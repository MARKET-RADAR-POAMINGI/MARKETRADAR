// Download dei dati di mercato lato server (niente CORS: si prova prima l'accesso diretto).
import { EQUITIES, ETFS, MACRO, CRYPTO, LITE, MINI } from "./universe.mjs";
import { buildFromYahoo, buildFromCrypto } from "./builders.mjs";
import { computeSignal } from "./signal.mjs";

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
const T = () => AbortSignal.timeout(25000);

async function getJson(url){
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: T() });
  if(!r.ok) throw new Error(new URL(url).host + " " + r.status);
  return r.json();
}
function jinaExtract(txt){
  const i = txt.indexOf("Markdown Content:");
  const body = i >= 0 ? txt.slice(i + 17) : txt;
  const j = body.indexOf("{");
  if(j < 0) throw new Error("payload non riconosciuto");
  return JSON.parse(body.slice(j));
}

export async function fetchYahoo(symbols, range = "3mo"){
  const q = "/v7/finance/spark?symbols=" + symbols.map(encodeURIComponent).join(",") + "&range=" + range + "&interval=1d";
  const t1 = "https://query1.finance.yahoo.com" + q, t2 = "https://query2.finance.yahoo.com" + q;
  const attempts = [
    () => getJson(t1),
    () => getJson(t2),
    () => fetch("https://r.jina.ai/" + t1, { signal: T() }).then(r => { if(!r.ok) throw new Error("jina " + r.status); return r.text(); }).then(jinaExtract),
    () => getJson("https://api.allorigins.win/raw?url=" + encodeURIComponent(t1))
  ];
  let lastErr = null;
  for(const fn of attempts){
    try{
      const d = await fn();
      if(d && d.spark && Array.isArray(d.spark.result) && d.spark.result.length) return d.spark.result;
      throw new Error("struttura inattesa");
    }catch(e){ lastErr = e; }
  }
  throw lastErr || new Error("fonte non raggiungibile");
}

export async function fetchCrypto(list = CRYPTO){
  const ids = list.map(c => c[0]).join(",");
  return getJson("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=" + ids +
    "&order=market_cap_desc&sparkline=true&price_change_percentage=24h,7d");
}

async function pool(fns, limit){
  const res = new Array(fns.length);
  let i = 0;
  async function worker(){
    while(i < fns.length){
      const k = i++;
      try{ res[k] = { status: "fulfilled", value: await fns[k]() }; }
      catch(e){ res[k] = { status: "rejected", reason: e }; }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, fns.length) }, worker));
  return res;
}

export async function collectAssets(deps = {}, opts = {}){
  const yahoo = deps.fetchYahoo || fetchYahoo, crypto = deps.fetchCrypto || fetchCrypto;
  const set = opts.universe === "mini" ? MINI : (opts.universe === "lite" ? LITE : null);
  const pick = (arr) => (set ? arr.filter(x => set.has(x[0])) : arr);
  const eq = pick(EQUITIES), etf = pick(ETFS), mac = pick(MACRO), cry = pick(CRYPTO);
  const metaMap = {};
  eq.concat(etf, mac).forEach(x => { metaMap[x[0]] = x; });
  const CHUNK = 18;
  const chunks = (arr) => { const o = []; for(let i = 0; i < arr.length; i += CHUNK) o.push(arr.slice(i, i + CHUNK)); return o; };
  const groups = set ? chunks(eq.concat(etf, mac).map(x => x[0])) : [...chunks(eq.map(x => x[0])), ...chunks(etf.map(x => x[0])), ...chunks(mac.map(x => x[0]))];
  const tasks = groups.map(g => () => yahoo(g, "3mo"));
  tasks.push(() => crypto(cry));

  const rounds = opts.universe ? 1 : 3;          // elenco completo: fino a 3 ritentativi con pause crescenti
  const settled = await pool(tasks, opts.universe ? 4 : 3);
  for(let round = 0; round < rounds; round++){
    const failed = [];
    settled.forEach((r, i) => { if(r.status !== "fulfilled") failed.push(i); });
    if(!failed.length) break;
    await new Promise(res => setTimeout(res, 1500 * (round + 1)));
    const retry = await pool(failed.map(i => tasks[i]), 2);
    retry.forEach((r, k) => { if(r.status === "fulfilled") settled[failed[k]] = r; });
  }

  let assets = [], okY = 0, okC = 0;
  const errors = [];
  settled.forEach((r, i) => {
    if(i < groups.length){
      if(r.status === "fulfilled"){ assets = assets.concat(buildFromYahoo(r.value, metaMap)); okY++; }
      else errors.push(String(r.reason && r.reason.message || r.reason));
    } else if(r.status === "fulfilled"){ assets = assets.concat(buildFromCrypto(r.value)); okC++; }
    else errors.push("coingecko: " + String(r.reason && r.reason.message || r.reason));
  });

  const seen = new Set();
  assets = assets.filter(a => { if(seen.has(a.sym)) return false; seen.add(a.sym); return true; });
  assets.forEach(a => { a.sig = computeSignal(a); });
  assets.sort((x, y) => y.sig.score - x.sig.score);
  return { assets, okY, totY: groups.length, okC, errors: [...new Set(errors)].slice(0, 4) };
}
