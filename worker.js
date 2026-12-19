// Aktien-Swipe Live-Dienst (Cloudflare Worker)
// Liefert aktuelle Kurse (Yahoo-Finance-Chartdaten) und Börsennews (Google-News-RSS, deutsch) für die App.
// Endpunkte:
//   GET /quote?s=SAP.DE,AAPL,...   -> { quotes: { "SAP.DE": { price, prev, change, changePct, currency, time, exchange, name, spark } } }
//   GET /history?s=SAP.DE&range=1y -> { currency, points: [[zeit_ms, schlusskurs], ...] }   (Tageskurse; range 1mo|3mo|6mo|1y|2y|5y)
//   GET /news?q=SAP%20Aktie        -> { items: [ { title, link, source, time } ] }
//   GET /lists?ids=CODE1,CODE2     -> { lists: { CODE1: { name, liked, upd } | null } }   (Merklisten von Freunden)
//   POST /list {id,token,name,liked} -> eigene Merkliste speichern; {id,token,remove:true} löscht sie
//   GET /sync?id=HASH              -> { v, upd, blob } | { v:0 }   (verschlüsselter Geräte-Abgleich)
//   POST /sync {id,v,blob}         -> speichert, wenn v zur gespeicherten Version passt (sonst 409 mit aktuellem Stand); {id,remove:true} löscht
//   Für die Freundeslisten und den Geräte-Abgleich braucht der Dienst einen KV-Speicher mit dem Namen LISTS (siehe wrangler.toml).
// Einrichtung: siehe ANLEITUNG.md

// Nur diese Webseiten dürfen den Dienst abfragen. Eigene Adresse hier eintragen, falls abweichend.
const ALLOWED_ORIGINS = [
  "https://codric231.github.io",
  "http://localhost:8765",
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const MAX_SYMBOLS = 40;

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get("Origin") || "";
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = allowed ? { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } : {};
    if (request.method === "OPTIONS") return new Response(null, { status: allowed ? 204 : 403, headers: { ...cors, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" } });
    if (request.method !== "GET" && request.method !== "POST") return json({ error: "Nur GET und POST" }, 405, cors);
    if (origin && !allowed) return json({ error: "Diese Webseite ist nicht freigeschaltet" }, 403, cors);

    const url = new URL(request.url);
    try {
      if (url.pathname === "/list" && request.method === "POST") return json(...await saveList(request, env), cors);
      if (url.pathname === "/lists") return json(...await getLists(url, env), cors);
      if (url.pathname === "/sync") return json(...await (request.method === "POST" ? saveSync(request, env) : getSync(url, env)), cors);
      if (request.method !== "GET") return json({ error: "Nur GET" }, 405, cors);
      if (url.pathname === "/quote") {
        const syms = (url.searchParams.get("s") || "").split(",").map(s => s.trim()).filter(s => /^[A-Za-z0-9.\-^=]{1,20}$/.test(s)).slice(0, MAX_SYMBOLS);
        if (!syms.length) return json({ error: "Parameter s fehlt" }, 400, cors);
        const entries = await Promise.all(syms.map(async s => [s, await cached(ctx, "q:" + s, 60, () => quote(s))]));
        return json({ quotes: Object.fromEntries(entries) }, 200, cors);
      }
      if (url.pathname === "/history") {
        const s = url.searchParams.get("s") || "", range = url.searchParams.get("range") || "1y";
        if (!/^[A-Za-z0-9.\-^=]{1,20}$/.test(s)) return json({ error: "Parameter s fehlt" }, 400, cors);
        if (!["1mo", "3mo", "6mo", "1y", "2y", "5y"].includes(range)) return json({ error: "Ungültiger Zeitraum" }, 400, cors);
        return json(await cached(ctx, "h:" + s + ":" + range, 3600, () => history(s, range)), 200, cors);
      }
      if (url.pathname === "/news") {
        const q = (url.searchParams.get("q") || "").slice(0, 120);
        if (!q) return json({ error: "Parameter q fehlt" }, 400, cors);
        const data = await cached(ctx, "n:" + q, 600, () => news(q));
        return json(data, 200, cors);
      }
      return json({ ok: true, info: "Aktien-Swipe Live-Dienst. Endpunkte: /quote?s=SAP.DE  und  /news?q=SAP%20Aktie" }, 200, cors);
    } catch (e) {
      return json({ error: String(e && e.message || e) }, 502, cors);
    }
  },
};

// ---------- Freundeslisten ----------
// Jede Merkliste liegt unter ihrem Freundescode. Ändern darf sie nur, wer das geheime Token kennt (gespeichert wird nur dessen Hash).
const CODE_RE = /^[A-HJ-NP-Z2-9]{8}$/;          // 8 Zeichen ohne leicht verwechselbare (0, O, 1, I)
const TICKER_RE = /^[A-Za-z0-9.\- ]{1,12}$/;
const MAX_LIKED = 400, MAX_IDS = 40;

async function sha256(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function noStore(env) {
  return !env || !env.LISTS ? [{ error: "Freundeslisten sind im Live-Dienst noch nicht eingerichtet (KV-Speicher LISTS fehlt)." }, 503] : null;
}

async function saveList(request, env) {
  const miss = noStore(env); if (miss) return miss;
  let b; try { b = await request.json(); } catch (e) { return [{ error: "Ungültige Daten" }, 400]; }
  const id = String(b.id || ""), token = String(b.token || "");
  if (!CODE_RE.test(id) || !/^[a-f0-9]{32,64}$/.test(token)) return [{ error: "Ungültiger Code" }, 400];
  const key = "l:" + id, th = await sha256(token);
  const old = await env.LISTS.get(key, "json");
  if (old && old.th !== th) return [{ error: "Dieser Code gehört zu einem anderen Gerät" }, 403];
  if (b.remove) { if (old) await env.LISTS.delete(key); return [{ ok: true, removed: true }, 200]; }
  const name = String(b.name || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 24);
  if (!name) return [{ error: "Bitte einen Spitznamen angeben" }, 400];
  const liked = [...new Set((Array.isArray(b.liked) ? b.liked : []).map(String).filter(t => TICKER_RE.test(t)))].slice(0, MAX_LIKED);
  const rec = { name, liked, upd: Date.now(), th };
  await env.LISTS.put(key, JSON.stringify(rec));
  return [{ ok: true, upd: rec.upd }, 200];
}

async function getLists(url, env) {
  const miss = noStore(env); if (miss) return miss;
  const ids = [...new Set((url.searchParams.get("ids") || "").split(",").map(s => s.trim().toUpperCase()).filter(s => CODE_RE.test(s)))].slice(0, MAX_IDS);
  if (!ids.length) return [{ error: "Parameter ids fehlt" }, 400];
  const out = {};
  await Promise.all(ids.map(async id => {
    const r = await env.LISTS.get("l:" + id, "json");
    out[id] = r ? { name: r.name, liked: r.liked, upd: r.upd } : null;   // Token-Hash wird nie herausgegeben
  }));
  return [{ lists: out }, 200];
}

// ---------- Geräte-Abgleich ----------
// Die App verschlüsselt ihre Daten selbst (AES-GCM, Schlüssel aus dem Abgleich-Code). Hier liegt nur ein unlesbarer Block.
// Die id ist ein Hash des Codes; wer den Code nicht kennt, findet und entschlüsselt nichts.
const SYNC_ID_RE = /^[a-f0-9]{64}$/;
const MAX_BLOB = 300000;

async function getSync(url, env) {
  const miss = noStore(env); if (miss) return miss;
  const id = url.searchParams.get("id") || "";
  if (!SYNC_ID_RE.test(id)) return [{ error: "Ungültiger Abgleich-Code" }, 400];
  const r = await env.LISTS.get("s:" + id, "json");
  return [r ? { v: r.v, upd: r.upd, blob: r.blob } : { v: 0 }, 200];
}

async function saveSync(request, env) {
  const miss = noStore(env); if (miss) return miss;
  let b; try { b = await request.json(); } catch (e) { return [{ error: "Ungültige Daten" }, 400]; }
  const id = String(b.id || "");
  if (!SYNC_ID_RE.test(id)) return [{ error: "Ungültiger Abgleich-Code" }, 400];
  const key = "s:" + id;
  if (b.remove) { await env.LISTS.delete(key); return [{ ok: true, removed: true }, 200]; }
  const blob = String(b.blob || "");
  if (!blob || blob.length > MAX_BLOB || !/^[A-Za-z0-9+/=.]+$/.test(blob)) return [{ error: "Ungültige oder zu große Daten" }, 400];
  const cur = await env.LISTS.get(key, "json");
  const v = cur ? cur.v : 0;
  if (Number(b.v) !== v) return [{ error: "conflict", v, upd: cur && cur.upd, blob: cur && cur.blob }, 409];
  const rec = { v: v + 1, upd: Date.now(), blob };
  await env.LISTS.put(key, JSON.stringify(rec));
  return [{ ok: true, v: rec.v, upd: rec.upd }, 200];
}

function json(obj, status, headers) {
  return new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers } });
}

// Kleiner Zwischenspeicher, damit wiederholte Abrufe die Quellen nicht belasten.
async function cached(ctx, key, seconds, fn) {
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const req = new Request("https://cache.local/" + encodeURIComponent(key));
  if (cache) {
    const hit = await cache.match(req);
    if (hit) return hit.json();
  }
  const data = await fn();
  if (cache && !data.error) {
    const res = new Response(JSON.stringify(data), { headers: { "Cache-Control": `max-age=${seconds}` } });
    ctx && ctx.waitUntil ? ctx.waitUntil(cache.put(req, res)) : await cache.put(req, res);
  }
  return data;
}

async function quote(sym) {
  let lastErr = "";
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    const r = await fetch(`https://${host}/v8/finance/chart/${encodeURIComponent(sym)}?range=1d&interval=5m`, { headers: { "User-Agent": UA, "Accept": "application/json" } });
    if (!r.ok) { lastErr = r.status === 404 ? "Kein Kurs für dieses Kürzel gefunden" : "Kursquelle antwortet mit " + r.status; if (r.status === 404) break; continue; }
    const d = await r.json();
    const res = d && d.chart && d.chart.result && d.chart.result[0];
    if (!res || !res.meta) { lastErr = (d && d.chart && d.chart.error && d.chart.error.description) || "Kein Kurs gefunden"; continue; }
    const m = res.meta;
    let price = m.regularMarketPrice, prev = m.previousClose ?? m.chartPreviousClose, cur = m.currency;
    const closes = ((res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || []).filter(v => typeof v === "number");
    let spark = closes;
    if (spark.length > 60) { const step = spark.length / 60; spark = Array.from({ length: 60 }, (_, i) => spark[Math.floor(i * step)]); spark.push(closes[closes.length - 1]); }
    // Britische Kurse kommen in Pence
    if (cur === "GBp" || cur === "GBX") { price /= 100; prev = prev != null ? prev / 100 : prev; spark = spark.map(v => v / 100); cur = "GBP"; }
    if (cur === "ILA") { price /= 100; prev = prev != null ? prev / 100 : prev; spark = spark.map(v => v / 100); cur = "ILS"; }
    const change = prev != null ? price - prev : null;
    return {
      price, prev, change, changePct: prev ? change / prev * 100 : null, currency: cur,
      time: m.regularMarketTime ? m.regularMarketTime * 1000 : null,
      exchange: m.fullExchangeName || m.exchangeName || "", name: m.longName || m.shortName || "",
      spark: spark.map(v => Math.round(v * 10000) / 10000),
    };
  }
  return { error: lastErr || "Kurs nicht verfügbar" };
}

// Tagesschlusskurse für den Verlauf seit dem Merken
async function history(sym, range) {
  let lastErr = "";
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    const r = await fetch(`https://${host}/v8/finance/chart/${encodeURIComponent(sym)}?range=${range}&interval=1d`, { headers: { "User-Agent": UA, "Accept": "application/json" } });
    if (!r.ok) { lastErr = r.status === 404 ? "Kein Kurs für dieses Kürzel gefunden" : "Kursquelle antwortet mit " + r.status; if (r.status === 404) break; continue; }
    const d = await r.json();
    const res = d && d.chart && d.chart.result && d.chart.result[0];
    if (!res || !res.timestamp) { lastErr = "Kein Verlauf gefunden"; continue; }
    let cur = res.meta && res.meta.currency, div = 1;
    if (cur === "GBp" || cur === "GBX") { div = 100; cur = "GBP"; }
    if (cur === "ILA") { div = 100; cur = "ILS"; }
    const closes = (res.indicators && res.indicators.quote && res.indicators.quote[0] && res.indicators.quote[0].close) || [];
    const points = res.timestamp.map((t, i) => [t * 1000, closes[i]]).filter(p => typeof p[1] === "number").map(p => [p[0], Math.round(p[1] / div * 10000) / 10000]);
    return { currency: cur, points };
  }
  return { error: lastErr || "Verlauf nicht verfügbar" };
}

// Newsquellen der Reihe nach: Google News, Bing News, Yahoo Finance. Fällt eine aus, springt die nächste ein.
async function news(q) {
  const errors = [];
  for (const [name, fn] of [["Google", googleNews], ["Bing", bingNews], ["Yahoo", yahooNews]]) {
    try {
      const items = await fn(q);
      if (items.length) {
        items.sort((a, b) => (b.time || 0) - (a.time || 0));
        return { items: items.slice(0, 8) };
      }
      errors.push(name + ": keine Treffer");
    } catch (e) {
      errors.push(name + ": " + (e && e.message || e));
    }
  }
  return errors.every(e => /keine Treffer/.test(e)) ? { items: [] } : { error: "Newsquellen nicht erreichbar (" + errors.join(", ") + ")" };
}

async function getText(u) {
  const r = await fetch(u, { headers: { "User-Agent": UA, "Accept-Language": "de-DE,de;q=0.9" } });
  if (!r.ok) throw new Error("antwortet mit " + r.status);
  return r.text();
}

function rssItems(xml) {
  const out = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const it = m[1];
    const get = tag => { const x = it.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`)); return x ? decode(x[1]) : ""; };
    const t = Date.parse(get("pubDate"));
    out.push({ title: get("title"), link: get("link"), source: get("source") || get("News:Source"), time: isNaN(t) ? null : t });
  }
  return out;
}

function clean(items) {
  return items.filter(i => i.title && /^https?:\/\//.test(i.link)).slice(0, 8);
}

async function googleNews(q) {
  const xml = await getText(`https://news.google.com/rss/search?q=${encodeURIComponent(q + " when:14d")}&hl=de&gl=DE&ceid=DE:de`);
  return clean(rssItems(xml).map(i => {
    if (i.source && i.title.endsWith(" - " + i.source)) i.title = i.title.slice(0, -(i.source.length + 3));
    return i;
  }));
}

async function bingNews(q) {
  const xml = await getText(`https://www.bing.com/news/search?q=${encodeURIComponent(q)}&format=rss&setlang=de-DE&cc=DE&mkt=de-DE&qft=sortbydate%3d%221%22`);
  return clean(rssItems(xml).map(i => {
    // Bing verpackt Links in eine Weiterleitung; die echte Adresse steht im Parameter url
    try { const u = new URL(i.link); const real = u.searchParams.get("url"); if (real && /^https?:\/\//.test(real)) i.link = real; } catch (e) {}
    if (!i.source) { try { i.source = new URL(i.link).hostname.replace(/^www\./, ""); } catch (e) {} }
    return i;
  }));
}

async function yahooNews(q) {
  const term = q.replace(/["“”]/g, "").replace(/\s+Aktie$/i, "").trim();
  for (const host of ["query2.finance.yahoo.com", "query1.finance.yahoo.com"]) {
    const r = await fetch(`https://${host}/v1/finance/search?q=${encodeURIComponent(term)}&quotesCount=0&newsCount=8&lang=de-DE&region=DE`, { headers: { "User-Agent": UA, "Accept": "application/json" } });
    if (!r.ok) continue;
    const d = await r.json();
    return clean((d.news || []).map(n => ({ title: n.title || "", link: n.link || "", source: n.publisher || "", time: n.providerPublishTime ? n.providerPublishTime * 1000 : null })));
  }
  throw new Error("antwortet nicht");
}

function decode(s) {
  return s.replace(/^<!\[CDATA\[|\]\]>$/g, "").replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&amp;/g, "&").trim();
}
