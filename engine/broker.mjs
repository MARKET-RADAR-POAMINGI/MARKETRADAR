// Collegamento a un broker esterno (Alpaca). Rispecchia le posizioni della simulazione.
// PAPER (conto di prova) è il default. Il REALE si attiva solo con BROKER_MODE=live + LIVE_CONFIRM esatto + BROKER_PER_POS.
import { newStats, recordTrade, recordEquity } from "./stats.mjs";

export const LIVE_PHRASE = "SI_USA_DENARO_REALE";
const URLS = { paper: "https://paper-api.alpaca.markets", live: "https://api.alpaca.markets" };

export function brokerConfig(env){
  const name = (env.BROKER || "").trim().toLowerCase();
  if(!name || name === "off") return { enabled: false, mode: "off" };
  if(name !== "alpaca") return { enabled: false, mode: "off", error: "Broker non supportato: " + name };
  if(!env.ALPACA_KEY || !env.ALPACA_SECRET) return { enabled: false, mode: "off", error: "Mancano i secret ALPACA_KEY / ALPACA_SECRET" };
  let mode = (env.BROKER_MODE || "paper").trim().toLowerCase();
  if(mode === "live"){
    if(env.LIVE_CONFIRM !== LIVE_PHRASE) return { enabled: false, mode: "off", error: "Modalità reale richiesta ma LIVE_CONFIRM non è corretto: ordini bloccati" };
    if(!env.BROKER_PER_POS) return { enabled: false, mode: "off", error: "Modalità reale: imposta BROKER_PER_POS (importo per posizione)" };
  } else mode = "paper";
  return {
    enabled: true, mode, base: URLS[mode], key: env.ALPACA_KEY, secret: env.ALPACA_SECRET,
    perPos: Number(env.BROKER_PER_POS || 1000), maxOpen: Number(env.BROKER_MAX_OPEN || 10),
    lossLimitPct: Number(env.DAILY_LOSS_LIMIT_PCT || 3), kill: env.KILL_SWITCH === "1"
  };
}

async function api(cfg, method, path, body){
  const r = await fetch(cfg.base + path, {
    method, signal: AbortSignal.timeout(20000),
    headers: { "APCA-API-KEY-ID": cfg.key, "APCA-API-SECRET-KEY": cfg.secret, "Content-Type": "application/json", Accept: "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const txt = await r.text();
  let j = null; try{ j = txt ? JSON.parse(txt) : null; }catch(e){}
  if(!r.ok){ const err = new Error(method + " " + path.split("?")[0] + " → " + r.status + " " + ((j && j.message) || txt.slice(0, 120))); err.status = r.status; throw err; }
  return j;
}

// solo azioni/ETF USA (ticker senza suffisso) e crypto principali: il resto (indici, valute, futures, borse estere) non è negoziabile qui
export function mapSymbol(m){
  if(m.cls === "Crypto") return { order: m.sym + "/USD", pos: m.sym + "USD", crypto: true };
  if((m.cls === "Azioni" || m.cls === "ETF") && /^[A-Z]{1,5}$/.test(m.ysym || "")) return { order: m.ysym, pos: m.ysym, crypto: false };
  return null;
}

const keep = (arr, n) => { if(arr.length > n) arr.length = n; };

export async function runBroker(cfg, state, meta, now){
  const B = state.broker || (state.broker = {});
  B.orders = B.orders || []; B.errors = B.errors || []; B.managed = B.managed || {};
  B.tradable = B.tradable || {}; B.stats = B.stats || newStats();
  B.mode = cfg.mode; B.enabled = cfg.enabled; B.config = cfg.enabled ? { perPos: cfg.perPos, maxOpen: cfg.maxOpen, lossLimitPct: cfg.lossLimitPct } : null;
  B.halted = null; B.lastRun = now;
  B.error = cfg.error || null;
  if(!cfg.enabled) return;

  const fail = (msg) => { B.errors.unshift({ t: now, msg }); keep(B.errors, 20); };
  const logOrder = (o) => { B.orders.unshift(o); keep(B.orders, 60); };

  try{
    const acct = await api(cfg, "GET", "/v2/account");
    const eq = Number(acct.equity), last = Number(acct.last_equity);
    B.account = { equity: eq, lastEquity: last, cash: Number(acct.cash), status: acct.status, currency: acct.currency, t: now };
    recordEquity(B.stats, now, eq);
    if(acct.trading_blocked || acct.account_blocked) B.halted = "Account bloccato dal broker";
    if(last > 0 && (eq / last - 1) * 100 <= -cfg.lossLimitPct) B.halted = "Limite di perdita giornaliera (-" + cfg.lossLimitPct + "%) raggiunto: nuovi acquisti sospesi";
    if(cfg.kill) B.halted = "KILL_SWITCH attivo: nuovi acquisti sospesi";

    const clock = await api(cfg, "GET", "/v2/clock");
    B.marketOpen = !!clock.is_open;
    const positions = await api(cfg, "GET", "/v2/positions");
    const held = {}; positions.forEach(p => { held[p.symbol] = p; });
    B.positions = positions.map(p => ({ symbol: p.symbol, qty: +p.qty, avg: +p.avg_entry_price, price: +p.current_price, pl: +p.unrealized_pl, plpc: +p.unrealized_plpc * 100 }));

    const desired = state.sim.positions;

    // 1) vendite: posizioni aperte dal bot che la simulazione ha chiuso
    for(const sym of Object.keys(B.managed)){
      if(desired[sym]) continue;
      const m = B.managed[sym].m;
      if(!held[m.pos]){ delete B.managed[sym]; continue; }
      if(!m.crypto && !clock.is_open) continue;            // le azioni si vendono all'apertura del mercato
      try{
        await api(cfg, "DELETE", "/v2/positions/" + encodeURIComponent(m.pos));
        logOrder({ t: now, side: "sell", sym, symbol: m.order, mode: cfg.mode, status: "inviato" });
        recordTrade(B.stats, now, "sell", 0);
        delete B.managed[sym];
      }catch(e){ fail("vendita " + sym + ": " + e.message); }
    }

    // 2) acquisti: solo posizioni appena aperte dalla simulazione (entro 90 minuti)
    if(!B.halted){
      let open = Object.keys(B.managed).length;
      for(const sym of Object.keys(desired)){
        const p = desired[sym];
        if(B.managed[sym] || now - p.openT > 90 * 60 * 1000) continue;
        const info = meta[sym]; if(!info) continue;
        const m = mapSymbol(info); if(!m) continue;
        if(held[m.pos]) continue;                           // già in portafoglio: non si tocca
        if(!m.crypto && !clock.is_open) continue;
        if(open >= cfg.maxOpen) break;
        if(B.tradable[m.order] === undefined){
          try{ const a = await api(cfg, "GET", "/v2/assets/" + encodeURIComponent(m.order)); B.tradable[m.order] = !!(a.tradable && a.status === "active"); }
          catch(e){ B.tradable[m.order] = false; }
        }
        if(!B.tradable[m.order]) continue;
        try{
          const o = await api(cfg, "POST", "/v2/orders", {
            symbol: m.order, side: "buy", type: "market", notional: String(cfg.perPos),
            time_in_force: m.crypto ? "gtc" : "day", client_order_id: "mr-" + sym + "-" + p.openT
          });
          B.managed[sym] = { m, openT: p.openT, notional: cfg.perPos };
          logOrder({ t: now, side: "buy", sym, symbol: m.order, notional: cfg.perPos, mode: cfg.mode, id: o && o.id, status: o && o.status });
          recordTrade(B.stats, now, "buy");
          open++;
        }catch(e){
          if(e.status === 422 && /client_order_id/.test(e.message)) B.managed[sym] = { m, openT: p.openT, notional: cfg.perPos };
          else fail("acquisto " + sym + ": " + e.message);
        }
      }
    }
  }catch(e){
    B.error = e.message; fail(e.message);
  }
}
