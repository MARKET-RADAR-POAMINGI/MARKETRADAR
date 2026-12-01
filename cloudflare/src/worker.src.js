// Market Radar su Cloudflare: un solo Worker serve il cruscotto, l'API protetta da login e il ciclo ogni 5 minuti.
import DASH_HTML from "./dashboard.html";
import { runCycleCore } from "../../engine/cycle.mjs";

const enc = new TextEncoder();
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

async function digest(s){ return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s))); }
async function safeEqual(a, b){
  const x = await digest(String(a)), y = await digest(String(b));
  let d = 0; for(let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}

let ready = null;
function init(env){
  if(!ready) ready = env.DB.prepare("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)").run()
    .then(() => env.DB.prepare("CREATE TABLE IF NOT EXISTS fails (ip TEXT NOT NULL, t INTEGER NOT NULL)").run())
    .catch(e => { ready = null; throw e; });
  return ready;
}
async function kvGet(env, k){
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k = ?").bind(k).first();
  return r ? JSON.parse(r.v) : null;
}
async function kvSet(env, k, v){
  await env.DB.prepare("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(k, JSON.stringify(v)).run();
}

// accesso: HTTP Basic con DASH_USER / DASH_PASS (secret del Worker). Dopo 8 errori in 15 minuti da uno stesso IP si blocca.
async function authorize(req, env){
  if(!env.DASH_USER || !env.DASH_PASS) return { status: 503, error: "Imposta i secret DASH_USER e DASH_PASS nel Worker." };
  const ip = req.headers.get("CF-Connecting-IP") || "?";
  const now = Date.now();
  const f = await env.DB.prepare("SELECT COUNT(*) AS c FROM fails WHERE ip = ? AND t > ?").bind(ip, now - 15 * 60 * 1000).first();
  if(f && f.c >= 8) return { status: 429, error: "Troppi tentativi: riprova tra 15 minuti." };
  let u = "", p = "";
  const h = req.headers.get("Authorization") || "";
  if(h.startsWith("Basic ")){
    try{
      const raw = new TextDecoder().decode(Uint8Array.from(atob(h.slice(6)), c => c.charCodeAt(0)));
      const i = raw.indexOf(":"); u = raw.slice(0, i); p = raw.slice(i + 1);
    }catch(e){}
  }
  const okU = await safeEqual(u.trim().toLowerCase(), String(env.DASH_USER).trim().toLowerCase());
  const okP = await safeEqual(p, env.DASH_PASS);
  if(okU && okP) return { ok: true };
  await env.DB.prepare("INSERT INTO fails (ip, t) VALUES (?, ?)").bind(ip, now).run();
  await env.DB.prepare("DELETE FROM fails WHERE t < ?").bind(now - 3600 * 1000).run();
  await sleep(600);
  return { status: 401, error: "Credenziali non valide." };
}

async function tick(env, opts = {}){
  await init(env);
  try{
    const prev = await kvGet(env, "state");
    const r = await runCycleCore(prev, { CYCLE_SEC: "60", UNIVERSE: "lite", ...env }, opts);
    if(r.changed) await kvSet(env, "state", r.state);
    if(r.changed) await env.DB.prepare("DELETE FROM kv WHERE k = 'error'").run();
    return r.log;
  }catch(e){
    await kvSet(env, "error", { t: Date.now(), msg: String(e && e.message || e).slice(0, 300) });
    throw e;
  }
}

export default {
  async fetch(req, env, ctx){
    const url = new URL(req.url);
    if(req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")){
      return new Response(DASH_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "referrer-policy": "no-referrer" } });
    }
    if(url.pathname === "/api/state" || url.pathname === "/api/run"){
      try{ await init(env); }catch(e){ return json({ error: "Database D1 non collegato: aggiungi il binding DB al Worker." }, 500); }
      const a = await authorize(req, env);
      if(!a.ok) return json({ error: a.error }, a.status);
      if(url.pathname === "/api/state" && req.method === "GET"){
        const st = await kvGet(env, "state");
        const err = await kvGet(env, "error");
        if(!st) return json({ empty: true, workerError: err });
        if(err && err.t > (st.updatedAt || 0)) st.workerError = err;
        return json(st);
      }
      if(url.pathname === "/api/run" && req.method === "POST"){
        try{
          const log = await tick(env, { force: true, reset: url.searchParams.get("reset") === "1" });
          return json({ ok: true, log });
        }catch(e){ return json({ error: String(e && e.message || e) }, 500); }
      }
      return json({ error: "Metodo non consentito" }, 405);
    }
    return new Response("Not found", { status: 404 });
  },
  async scheduled(event, env, ctx){
    ctx.waitUntil(tick(env).catch(() => {}));
  }
};
