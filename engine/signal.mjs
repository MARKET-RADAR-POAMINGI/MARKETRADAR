// Motore di segnale: copia fedele del cruscotto (index.html), senza DOM.
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const avg = (a) => a.reduce((x,y)=>x+y,0)/a.length;
function stdev(a){
  if(a.length<2) return 0;
  const m = avg(a);
  return Math.sqrt(a.reduce((s,v)=>s+(v-m)*(v-m),0)/(a.length-1));
}
function fmtPct(v){
  // formattazione manuale (virgola decimale): evita Intl, molto costoso in CPU sui server con limiti stretti
  if(v==null || !isFinite(v)) return "—";
  return (v>0?"+":"") + v.toFixed(2).replace(".", ",") + "%";
}

function smaAt(arr, n){
  if(arr.length < n) return null;
  return avg(arr.slice(-n));
}
function rsiCalc(arr, period){
  if(arr.length < period+1) return null;
  let gain=0, loss=0;
  for(let i=arr.length-period; i<arr.length; i++){
    const d = arr[i]-arr[i-1];
    if(d>=0) gain += d; else loss -= d;
  }
  const ag = gain/period, al = loss/period;
  if(al === 0) return 100;
  const rs = ag/al;
  return 100 - (100/(1+rs));
}
function realizedVol(arr, tf){
  if(arr.length < 8) return null;
  const rets = [];
  for(let i=1;i<arr.length;i++){
    if(arr[i-1] > 0) rets.push(arr[i]/arr[i-1]-1);
  }
  if(rets.length < 6) return null;
  const slice = rets.slice(-30);
  const ann = tf === "1h" ? Math.sqrt(24*365) : Math.sqrt(252);
  return stdev(slice) * ann * 100;
}

/* ============================================================
   MOTORE DI SEGNALE
   ============================================================ */
export function computeSignal(a){
  const series = a.series || [];
  const tf = a.tf || "1d";
  const price = a.price;
  const parts = [];
  let raw = 0;

  const fastN = tf === "1h" ? 24 : 20;
  const slowN = tf === "1h" ? 120 : 50;
  const smaF = smaAt(series, fastN);
  const smaS = smaAt(series, slowN);

  // 1. trend
  if(smaF != null && smaS != null && price != null){
    if(price > smaF && smaF > smaS){
      raw += 2; parts.push(["Prezzo sopra la media breve, che è sopra la lunga: trend rialzista ordinato", 2]);
    } else if(price > smaF){
      raw += 1; parts.push(["Prezzo sopra la media breve ma struttura non ancora allineata", 1]);
    } else if(price < smaF && smaF < smaS){
      raw -= 2; parts.push(["Prezzo sotto la media breve, che è sotto la lunga: trend discendente", -2]);
    } else {
      raw -= 1; parts.push(["Prezzo sotto la media breve, struttura mista", -1]);
    }
  } else {
    parts.push(["Storico insufficiente per il confronto con le medie mobili", 0]);
  }

  // 2. RSI
  const rsi = rsiCalc(series, 14);
  if(rsi != null){
    if(rsi >= 75){ raw -= 1.5; parts.push(["RSI " + rsi.toFixed(0) + ": ipercomprato, ingresso tardivo", -1.5]); }
    else if(rsi >= 65){ raw += 0; parts.push(["RSI " + rsi.toFixed(0) + ": zona alta ma non estrema", 0]); }
    else if(rsi >= 45){ raw += 1; parts.push(["RSI " + rsi.toFixed(0) + ": zona neutra con margine di salita", 1]); }
    else if(rsi >= 30){ raw += 1.5; parts.push(["RSI " + rsi.toFixed(0) + ": area di ipervenduto, possibile rimbalzo", 1.5]); }
    else { raw += 1; parts.push(["RSI " + rsi.toFixed(0) + ": ipervenduto profondo, rischio di caduta in corso", 1]); }
  }

  // 3. momentum 7 giorni
  const m7 = a.chg7;
  if(m7 != null && isFinite(m7)){
    if(m7 > 5){ raw += 1; parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": accelerazione netta", 1]); }
    else if(m7 > 1){ raw += 0.5; parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": positivo", 0.5]); }
    else if(m7 > -1){ raw += 0; parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": piatto", 0]); }
    else if(m7 > -5){ raw -= 0.5; parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": in deterioramento", -0.5]); }
    else { raw -= 1; parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": correzione marcata", -1]); }
  }

  // 4. distanza dai massimi
  const hi = a.high52;
  let dd = null;
  if(hi && price){
    dd = (price/hi - 1) * 100;
    if(dd > -5){ raw -= 0.5; parts.push(["A " + dd.toFixed(1) + "% dal massimo: poco margine, rischio di acquisto sui massimi", -0.5]); }
    else if(dd > -15){ raw += 0.5; parts.push(["A " + dd.toFixed(1) + "% dal massimo: lieve ritracciamento", 0.5]); }
    else if(dd > -30){ raw += 1; parts.push(["A " + dd.toFixed(1) + "% dal massimo: correzione ampia, margine di recupero", 1]); }
    else { raw += 0.5; parts.push(["A " + dd.toFixed(1) + "% dal massimo: molto depresso, rischio elevato", 0.5]); }
  }

  // 5. volatilità
  const vol = realizedVol(series, tf);
  if(vol != null){
    if(vol > 60){ raw -= 1; parts.push(["Volatilità realizzata " + vol.toFixed(0) + "%: molto alta", -1]); }
    else if(vol > 35){ raw -= 0.5; parts.push(["Volatilità realizzata " + vol.toFixed(0) + "%: sopra la norma", -0.5]); }
    else { parts.push(["Volatilità realizzata " + vol.toFixed(0) + "%: contenuta", 0]); }
  }

  let score = clamp(50 + raw * 7, 0, 100);
  let state = score >= 68 ? "buy" : (score >= 50 ? "watch" : "wait");
  if(state === "buy" && rsi != null && rsi > 78){
    state = "watch";
    parts.push(["Declassato a Osserva: RSI oltre 78", 0]);
  }
  const risky = (vol != null && vol > 60) || (a.cls === "Crypto" && vol != null && vol > 80);

  return { score: Math.round(score), state, parts, rsi, vol, dd, smaF, smaS, risky };
}

