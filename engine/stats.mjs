// Statistiche per giorno / mese / anno (fuso Europe/Rome). Si accumulano per sempre.
// giorno nel fuso Europe/Rome calcolato a mano (ora legale: ultima domenica di marzo -> ultima di ottobre, 01:00 UTC)
function lastSunday(y, m){ const d = new Date(Date.UTC(y, m + 1, 0)); return d.getUTCDate() - d.getUTCDay(); }
function romeOffsetH(t){
  const y = new Date(t).getUTCFullYear();
  return (t >= Date.UTC(y, 2, lastSunday(y, 2), 1) && t < Date.UTC(y, 9, lastSunday(y, 9), 1)) ? 2 : 1;
}
export const dayKey = (t) => new Date(t + romeOffsetH(t) * 3600000).toISOString().slice(0, 10);   // 2026-11-28

export const newStats = () => ({ daily: {}, monthly: {}, yearly: {} });
const empty = () => ({ buys: 0, sells: 0, wins: 0, losses: 0, pnl: 0, eqOpen: null, eqClose: null });

function buckets(stats, t){
  const d = dayKey(t);
  const get = (map, k) => (map[k] || (map[k] = empty()));
  return [get(stats.daily, d), get(stats.monthly, d.slice(0, 7)), get(stats.yearly, d.slice(0, 4))];
}

// side: "buy" | "sell"; pnl solo per le vendite (profitto realizzato)
export function recordTrade(stats, t, side, pnl = 0){
  for(const b of buckets(stats, t)){
    if(side === "buy"){ b.buys++; continue; }
    b.sells++;
    b.pnl += pnl;
    if(pnl > 0) b.wins++; else if(pnl < 0) b.losses++;
  }
}

// capitale a fine ciclo: serve per la variazione di capitale (include il non realizzato)
export function recordEquity(stats, t, equity){
  for(const b of buckets(stats, t)){
    if(b.eqOpen == null) b.eqOpen = equity;
    b.eqClose = equity;
  }
}

export function pruneDaily(stats, keep = 400){
  const keys = Object.keys(stats.daily).sort();
  for(const k of keys.slice(0, Math.max(0, keys.length - keep))) delete stats.daily[k];
}
