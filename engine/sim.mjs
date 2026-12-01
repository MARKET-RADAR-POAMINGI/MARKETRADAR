// Simulazione di investimento: stessa logica del cruscotto (index.html), ora lato server.
import { recordTrade } from "./stats.mjs";

export function newSim(cfg){
  return { cash: cfg.start, positions: {}, closed: [], curve: [], lastCycleT: null, lastOps: [], cycles: 0 };
}

export function simTotals(sim, bySym, cfg){
  let openVal = 0, openCost = 0, unreal = 0;
  for(const sym of Object.keys(sim.positions)){
    const p = sim.positions[sym];
    const a = bySym[sym];
    const px = a && a.price != null ? a.price : p.entry;
    openVal += px * p.qty; openCost += p.entry * p.qty; unreal += (px - p.entry) * p.qty;
  }
  const realized = sim.closed.reduce((s, t) => s + t.pnl, 0);
  const equity = sim.cash + openVal;
  return { cash: sim.cash, openVal, openCost, unreal, realized, equity,
    openCount: Object.keys(sim.positions).length, pnl: equity - cfg.start, pct: (equity / cfg.start - 1) * 100 };
}

export function simCycle(state, assets, now, cfg){
  const sim = state.sim;
  const bySym = {}; assets.forEach(a => { bySym[a.sym] = a; });
  const th = cfg.threshold;
  const ops = [];

  // vendite: lo strumento non è più in segnale di ingresso
  for(const sym of Object.keys(sim.positions)){
    const p = sim.positions[sym];
    const a = bySym[sym];
    if(!a || a.price == null) continue;
    if(a.sig.state === "buy" && a.sig.score >= th) continue;
    const proceeds = a.price * p.qty;
    const pnl = proceeds - p.entry * p.qty;
    sim.cash += proceeds;
    sim.closed.push({ sym, name: p.name, cls: p.cls, entry: p.entry, exit: a.price, qty: p.qty, pnl,
      pct: (a.price / p.entry - 1) * 100, openT: p.openT, closeT: now });
    ops.push({ side: "sell", sym, name: p.name, cls: p.cls, ysym: a.ysym, price: a.price, pnl, pct: (a.price / p.entry - 1) * 100 });
    recordTrade(state.stats, now, "sell", pnl);
    delete sim.positions[sym];
  }
  if(sim.closed.length > 400) sim.closed = sim.closed.slice(-400);

  // acquisti: punteggio più alto per primo, entro limite posizioni e cassa
  const buys = assets.filter(a => a.sig.state === "buy" && a.sig.score >= th && a.price > 0 && !sim.positions[a.sym])
    .sort((x, y) => y.sig.score - x.sig.score);
  for(const a of buys){
    if(Object.keys(sim.positions).length >= cfg.maxOpen) break;
    const budget = Math.min(cfg.perPos, sim.cash);
    if(budget < 50) break;
    sim.cash -= budget;
    sim.positions[a.sym] = { sym: a.sym, name: a.longName, cls: a.cls, ysym: a.ysym, entry: a.price, qty: budget / a.price, openT: now, score: a.sig.score };
    ops.push({ side: "buy", sym: a.sym, name: a.longName, cls: a.cls, ysym: a.ysym, price: a.price, pnl: null, pct: null });
    recordTrade(state.stats, now, "buy");
  }

  const t = simTotals(sim, bySym, cfg);
  const lastPt = sim.curve[sim.curve.length - 1];
  if(!lastPt || now - lastPt.t >= 240000) sim.curve.push({ t: now, equity: t.equity });
  if(sim.curve.length > 300) sim.curve = sim.curve.slice(-300);
  sim.lastOps = ops.map(o => ({ side: o.side, sym: o.sym, name: o.name, price: o.price, pnl: o.pnl, pct: o.pct }));
  sim.lastCycleT = now;
  sim.cycles++;
  return { ops, totals: t };
}
