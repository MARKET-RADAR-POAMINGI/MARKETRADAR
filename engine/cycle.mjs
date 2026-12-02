// Un ciclo di Market Radar, indipendente da dove gira (GitHub Actions o Cloudflare Worker).
// Riceve lo stato corrente (o null) e lo restituisce aggiornato: non tocca file né database.
import { collectAssets } from "./data.mjs";
import { newSim, simCycle } from "./sim.mjs";
import { newStats, recordEquity, pruneDaily, dayKey } from "./stats.mjs";
import { brokerConfig, runBroker } from "./broker.mjs";

const num = (v, d) => (v !== undefined && v !== null && v !== "" && isFinite(Number(v)) ? Number(v) : d);

export function cfgFromEnv(env){
  return { start: num(env.SIM_START, 10000), perPos: num(env.SIM_PER_POS, 1000), maxOpen: num(env.SIM_MAX_OPEN, 10), threshold: num(env.THRESHOLD, 68), everySec: num(env.CYCLE_SEC, 300) };
}

function pushFeed(state, kind, title, meta, t){
  state.feed.unshift({ kind, title, meta, t });
  if(state.feed.length > 60) state.feed.length = 60;
}

// opts: { now, reset, force, data (dipendenze di test), brokerCfg }
export async function runCycleCore(state, env, opts = {}){
  const now = opts.now || Date.now();
  const CFG = cfgFromEnv(env);
  if(!state || opts.reset){
    state = { version: 1, startedAt: now, sim: newSim(CFG), stats: newStats(), feed: [], signals: [], health: { runs: 0, failed: 0 }, broker: {} };
    pushFeed(state, "info", "Simulazione avviata", "capitale " + CFG.start, now);
  }
  state.cfg = CFG;

  if(!opts.force && !opts.reset && state.sim.lastCycleT && now - state.sim.lastCycleT < 45000){
    return { state, skipped: true, log: "Ciclo già eseguito meno di 45 secondi fa: salto." };
  }

  const t0 = Date.now();
  const res = await collectAssets(opts.data, { universe: String(env.UNIVERSE || "").toLowerCase() });
  const h = state.health;
  h.runs = (h.runs || 0) + 1;
  h.lastRun = now;
  h.yahoo = res.okY === res.totY ? "OK" : (res.okY ? "Parziale " + res.okY + "/" + res.totY : "Errore");
  h.crypto = res.okC ? "OK" : "Errore";
  h.assets = res.assets.length;
  h.errors = res.errors;

  if(!res.assets.length){
    h.failed = (h.failed || 0) + 1; h.ok = false;
    return { state, changed: true, log: "Nessun dato di mercato ricevuto: " + res.errors.join(" | ") };
  }
  h.ok = true;

  const meta = {}; res.assets.forEach(a => { meta[a.sym] = { sym: a.sym, ysym: a.ysym, cls: a.cls }; });
  const { ops, totals } = simCycle(state, res.assets, now, CFG);
  recordEquity(state.stats, now, totals.equity);
  pruneDaily(state.stats);

  if(ops.length){
    const b = ops.filter(o => o.side === "buy").length, s = ops.length - b;
    pushFeed(state, "info", "Ciclo " + state.sim.cycles + ": " + [b && b + " acquisti", s && s + " vendite"].filter(Boolean).join(" e "),
      "capitale " + totals.equity.toFixed(0) + " (" + (totals.pnl >= 0 ? "+" : "") + totals.pnl.toFixed(0) + ")", now);
  }

  // elenco completo per il cruscotto (il browser non deve più scaricare nulla dai proxy)
  state.assets = res.assets.map(a => ({
    sym: a.sym, ysym: a.ysym, name: a.name, label: a.label, cls: a.cls, region: a.region,
    price: a.price, chg24: a.chg24, chg7: a.chg7, series: a.series.map(v => +Number(v).toPrecision(6)), tf: a.tf,
    high52: a.high52, low52: a.low52, volume: a.volume, mcap: a.mcap, longName: a.longName, src: a.src
  }));
  state.assetsAt = now;

  state.signals = res.assets.filter(a => a.sig.state === "buy").slice(0, 40)
    .map(a => ({ sym: a.sym, name: a.longName, cls: a.cls, price: a.price, score: a.sig.score }));
  state.totals = { equity: totals.equity, cash: totals.cash, realized: totals.realized, unreal: totals.unreal, pnl: totals.pnl, pct: totals.pct, open: totals.openCount, today: dayKey(now) };

  try{ await runBroker(opts.brokerCfg || brokerConfig(env), state, meta, now); }
  catch(e){ /* l'errore del broker è già registrato nello stato */ }

  state.updatedAt = now;
  h.durationMs = Date.now() - t0;
  return { state, changed: true, log: "Ciclo " + state.sim.cycles + " · strumenti " + res.assets.length + " · operazioni " + ops.length + " · capitale " + totals.equity.toFixed(2) + " · broker " + (state.broker.mode || "off") };
}
