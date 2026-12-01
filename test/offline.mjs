// Test offline: dati di mercato e broker finti. Verifica simulazione, conteggio puntate, profitti g/m/a, ordini al broker.
import fs from "node:fs";
import assert from "node:assert/strict";
process.env.STATE_FILE = "/tmp/mr-test/state.json";
fs.rmSync("/tmp/mr-test", { recursive: true, force: true });

const { runCycle } = await import("../engine/run.mjs");
const { brokerConfig } = await import("../engine/broker.mjs");

function closes(mode, seed){
  const out = []; let p = 100 + (seed % 50);
  for(let i = 0; i < 60; i++){
    const drift = mode === "up" ? 0.004 : -0.012;
    p *= 1 + drift + Math.sin(i * 1.7 + seed) * 0.012;
    out.push(p);
  }
  return out;
}
let mode = "up";
const fakeYahoo = async (symbols) => symbols.map((s, k) => {
  const c = closes(mode, k + s.length);
  const price = c[c.length - 1];
  return { symbol: s, response: [{ meta: { regularMarketPrice: price, regularMarketChangePercent: 0.5, fiftyTwoWeekHigh: price * 1.1, fiftyTwoWeekLow: price * 0.6, longName: s }, indicators: { quote: [{ close: c }] } }] };
});
const fakeCrypto = async () => [];
const data = { fetchYahoo: fakeYahoo, fetchCrypto: fakeCrypto };

// broker finto (Alpaca)
const calls = [];
const held = {};
globalThis.fetch = async (url, opt = {}) => {
  const u = new URL(url); const m = opt.method || "GET";
  calls.push(m + " " + u.pathname);
  const ok = (j) => ({ ok: true, status: 200, text: async () => JSON.stringify(j) });
  if(u.pathname === "/v2/account") return ok({ equity: "100000", last_equity: "100000", cash: "90000", status: "ACTIVE", currency: "USD" });
  if(u.pathname === "/v2/clock") return ok({ is_open: true });
  if(u.pathname === "/v2/positions" && m === "GET") return ok(Object.values(held));
  if(u.pathname.startsWith("/v2/assets/")) return ok({ tradable: true, status: "active" });
  if(u.pathname === "/v2/orders"){ const b = JSON.parse(opt.body); held[b.symbol] = { symbol: b.symbol, qty: "1", avg_entry_price: "100", current_price: "101", unrealized_pl: "1", unrealized_plpc: "0.01" }; return ok({ id: "o-" + b.symbol, status: "accepted" }); }
  if(u.pathname.startsWith("/v2/positions/") && m === "DELETE"){ delete held[decodeURIComponent(u.pathname.split("/").pop())]; return ok({}); }
  throw new Error("chiamata inattesa " + url);
};

const brokerCfg = brokerConfig({ BROKER: "alpaca", ALPACA_KEY: "k", ALPACA_SECRET: "s", BROKER_MODE: "paper", BROKER_PER_POS: "500" });
assert.equal(brokerCfg.mode, "paper");

// il reale senza conferma deve restare bloccato
assert.equal(brokerConfig({ BROKER: "alpaca", ALPACA_KEY: "k", ALPACA_SECRET: "s", BROKER_MODE: "live", BROKER_PER_POS: "50" }).enabled, false);
assert.equal(brokerConfig({ BROKER: "alpaca", ALPACA_KEY: "k", ALPACA_SECRET: "s", BROKER_MODE: "live", LIVE_CONFIRM: "SI_USA_DENARO_REALE" }).enabled, false); // manca BROKER_PER_POS
assert.equal(brokerConfig({ BROKER: "alpaca", ALPACA_KEY: "k", ALPACA_SECRET: "s", BROKER_MODE: "live", LIVE_CONFIRM: "SI_USA_DENARO_REALE", BROKER_PER_POS: "50" }).mode, "live");

const t0 = Date.UTC(2026, 10, 28, 10, 0, 0);
let s = await runCycle({ now: t0, data, brokerCfg });
console.log("ciclo1 buys:", Object.keys(s.sim.positions).length, "broker ordini:", s.broker.orders.length, "errori:", s.broker.errors);
assert.ok(Object.keys(s.sim.positions).length > 0 && Object.keys(s.sim.positions).length <= 10);
const day = Object.keys(s.stats.daily)[0];
assert.equal(s.stats.daily[day].buys, Object.keys(s.sim.positions).length);
assert.ok(s.broker.orders.length > 0);

// ciclo troppo ravvicinato (meno di 45 s): ignorato; dopo un minuto invece parte (ciclo ogni minuto)
let s2 = await runCycle({ now: t0 + 30000, data, brokerCfg });
assert.equal(s2.sim.cycles, 1);
s2 = await runCycle({ now: t0 + 61000, data, brokerCfg });
assert.equal(s2.sim.cycles, 2);

// mercato che crolla: tutte le posizioni chiudono in perdita, il broker vende
mode = "down";
s = await runCycle({ now: t0 + 6 * 60000, data, brokerCfg });
assert.equal(s.sim.cycles, 3);
console.log("ciclo2 sells:", s.stats.daily[day].sells, "pnl giorno:", s.stats.daily[day].pnl.toFixed(2), "ordini broker:", s.broker.orders.length);
assert.equal(Object.keys(s.sim.positions).length, 0);
assert.ok(s.stats.daily[day].sells > 0 && s.stats.daily[day].pnl < 0);
assert.equal(s.stats.daily[day].losses, s.stats.daily[day].sells);
assert.equal(s.stats.monthly[day.slice(0, 7)].sells, s.stats.daily[day].sells);
assert.equal(s.stats.yearly[day.slice(0, 4)].pnl, s.stats.daily[day].pnl);
assert.equal(Object.keys(s.broker.managed).length, 0);

// giorno successivo: nuovo bucket giornaliero, stesso mese
mode = "up";
s = await runCycle({ now: t0 + 26 * 3600 * 1000, data, brokerCfg });
assert.equal(Object.keys(s.stats.daily).length, 2);
assert.equal(Object.keys(s.stats.monthly).length, 1);
console.log("OK · cicli", s.sim.cycles, "· giorni", Object.keys(s.stats.daily).join(","), "· dimensione stato", fs.statSync(process.env.STATE_FILE).size, "byte");

// cifratura: lo stato pubblicato non deve contenere testo in chiaro e deve aprirsi solo con le credenziali giuste
const { seal, open } = await import("../engine/vault.mjs");
const raw = fs.readFileSync(process.env.STATE_FILE, "utf8");
const env = await seal(raw, "Mario", "frase di prova lunga");
assert.ok(!env.includes("\"sim\"") && !env.includes("\"positions\"") && !env.includes("equity"));
assert.equal(await open(env, "mario", "frase di prova lunga"), raw);
await assert.rejects(open(env, "mario", "sbagliata"));
console.log("cifratura OK");
