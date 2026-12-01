// Test del Worker Cloudflare con D1 simulato (SQLite), Yahoo finto e login.
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";
import path from "node:path";

const sqlite = new DatabaseSync(":memory:");
const DB = { prepare(sql){ const st = sqlite.prepare(sql); let args = [];
  const o = { bind(...a){ args = a; return o; }, async run(){ st.run(...args); return {}; }, async first(){ return st.get(...args) || null; } }; return o; } };

function closes(mode, seed){ const out = []; let p = 100 + (seed % 50);
  for(let i = 0; i < 60; i++){ p *= 1 + (mode === "up" ? 0.004 : -0.012) + Math.sin(i * 1.7 + seed) * 0.012; out.push(p); } return out; }
let mode = "up"; let fetchCount = 0;
globalThis.fetch = async (url) => {
  fetchCount++;
  const u = new URL(url);
  if(u.hostname.includes("yahoo")){
    const syms = decodeURIComponent(u.searchParams.get("symbols")).split(",");
    const result = syms.map((s, k) => { const c = closes(mode, k + s.length); const price = c.at(-1);
      return { symbol: s, response: [{ meta: { regularMarketPrice: price, regularMarketChangePercent: 0.5, fiftyTwoWeekHigh: price * 1.1, fiftyTwoWeekLow: price * 0.6, longName: s }, indicators: { quote: [{ close: c }] } }] }; });
    return { ok: true, status: 200, json: async () => ({ spark: { result } }) };
  }
  if(u.hostname.includes("coingecko")) return { ok: true, status: 200, json: async () => [] };
  throw new Error("chiamata inattesa " + url);
};

const worker = (await import(pathToFileURL(path.resolve("cloudflare/worker.js")).href)).default;
const env = { DB, DASH_USER: "Mario", DASH_PASS: "frase lunga di prova" };
const basic = (u, p) => "Basic " + Buffer.from(u + ":" + p).toString("base64");
const get = (p, h = {}) => worker.fetch(new Request("https://x.workers.dev" + p, { headers: { "CF-Connecting-IP": "1.2.3.4", ...h } }), env, {});

// pagina pubblica
let r = await get("/"); assert.equal(r.status, 200); assert.match(await r.text(), /Market Radar/);

// API senza credenziali o con password errata
r = await get("/api/state"); assert.equal(r.status, 401);
r = await get("/api/state", { Authorization: basic("mario", "sbagliata") }); assert.equal(r.status, 401);

// credenziali giuste, nessun ciclo ancora
r = await get("/api/state", { Authorization: basic("MARIO", "frase lunga di prova") });
assert.equal(r.status, 200); assert.equal((await r.json()).empty, true);

// avvio manuale + cron
r = await worker.fetch(new Request("https://x.workers.dev/api/run", { method: "POST", headers: { Authorization: basic("mario", "frase lunga di prova"), "CF-Connecting-IP": "1.2.3.4" } }), env, {});
let j = await r.json(); console.log("run:", r.status, j.log); assert.equal(r.status, 200);
r = await get("/api/state", { Authorization: basic("mario", "frase lunga di prova") });
let st = await r.json();
const day = Object.keys(st.stats.daily)[0];
assert.ok(st.health.assets <= 60, "elenco ridotto non applicato: " + st.health.assets);
console.log("strumenti:", st.health.assets, "· puntate oggi:", st.stats.daily[day].buys, "· chiamate fetch nel ciclo:", fetchCount);
assert.ok(st.stats.daily[day].buys > 0);
assert.ok(fetchCount <= 8, "troppe chiamate per il piano gratuito: " + fetchCount);
assert.ok(fetchCount <= 50, "oltre i 50 subrequest del piano gratuito: " + fetchCount);

// cron: mercato che crolla, ma entro 2 minuti viene saltato; con reset riparte
let waited = []; await worker.scheduled({}, env, { waitUntil: (p) => waited.push(p) }); await Promise.all(waited);
r = await get("/api/state", { Authorization: basic("mario", "frase lunga di prova") });
assert.equal((await r.json()).sim.cycles, 1);

// blocco dopo troppi tentativi
for(let i = 0; i < 8; i++) await get("/api/state", { Authorization: basic("mario", "no" + i), "CF-Connecting-IP": "9.9.9.9" });
r = await get("/api/state", { Authorization: basic("mario", "frase lunga di prova"), "CF-Connecting-IP": "9.9.9.9" });
assert.equal(r.status, 429);
// un altro IP non è bloccato
r = await get("/api/state", { Authorization: basic("mario", "frase lunga di prova"), "CF-Connecting-IP": "5.5.5.5" });
assert.equal(r.status, 200);

// senza secret il server rifiuta tutto
const bare = { DB }; r = await worker.fetch(new Request("https://x.workers.dev/api/state"), bare, {});
assert.equal(r.status, 503);
console.log("Worker OK");
