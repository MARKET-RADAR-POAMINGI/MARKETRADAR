// src/dashboard.html
var dashboard_default = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Market Radar \u2014 Segnali su azioni, indici, valute, materie prime e crypto</title>
<meta name="description" content="Cruscotto multi-mercato globale con aggiornamento automatico ogni 5 minuti: azioni, ETF, indici di ogni paese, materie prime, valute e criptovalute con un motore di segnali trasparente, notifiche di ingresso e resoconto giornaliero.">
<style>
:root{
  --bg:#07090c; --panel:#0e1218; --panel2:#141a22; --panel3:#1a212b;
  --line:#1e2733; --line2:#2a3543;
  --txt:#e9eff7; --dim:#8a97a8; --dim2:#5f6b7a;
  --gold:#f2b544; --up:#1fd18b; --down:#ff5c6c; --blue:#4aa8ff; --violet:#a78bfa;
  --mono:ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace;
  --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
html{overflow-x:hidden}
body{
  background:var(--bg); color:var(--txt); font-family:var(--sans);
  font-size:14px; line-height:1.5; -webkit-font-smoothing:antialiased;
  background-image:radial-gradient(900px 500px at 12% -8%,rgba(242,181,68,.07),transparent 60%),
                   radial-gradient(800px 500px at 92% 0%,rgba(74,168,255,.06),transparent 60%);
  background-attachment:fixed;
}
.wrap{max-width:1500px;margin:0 auto;padding:0 20px 60px}
a{color:var(--blue);text-decoration:none}
button{font-family:inherit;cursor:pointer}
.num{font-family:var(--mono);font-variant-numeric:tabular-nums;letter-spacing:-.2px}

/* ---------- topbar ---------- */
.topbar{
  position:sticky;top:0;z-index:60;backdrop-filter:blur(14px);
  background:rgba(7,9,12,.86);border-bottom:1px solid var(--line);
}
.topbar-in{max-width:1500px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.logo{
  width:34px;height:34px;border-radius:9px;flex:0 0 auto;
  background:linear-gradient(150deg,#f2b544,#c07d10);display:grid;place-items:center;
  box-shadow:0 0 0 1px rgba(242,181,68,.35),0 6px 18px -8px rgba(242,181,68,.7);
}
.logo svg{width:19px;height:19px;display:block}
.brand h1{font-size:15px;margin:0;letter-spacing:.14em;font-weight:700;text-transform:uppercase}
.brand span{display:block;font-size:10.5px;color:var(--dim2);letter-spacing:.1em;text-transform:uppercase;margin-top:1px}
.spacer{flex:1 1 auto}
.status{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--dim);font-family:var(--mono)}
.dot{width:7px;height:7px;border-radius:50%;background:var(--up);box-shadow:0 0 0 3px rgba(31,209,139,.16)}
.dot.warn{background:var(--gold);box-shadow:0 0 0 3px rgba(242,181,68,.16)}
.dot.err{background:var(--down);box-shadow:0 0 0 3px rgba(255,92,108,.16)}
.dot.pulse{animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
.clock{font-family:var(--mono);font-size:12.5px;color:var(--txt);letter-spacing:.02em}
.btn{
  border:1px solid var(--line2);background:var(--panel2);color:var(--txt);
  padding:7px 13px;border-radius:8px;font-size:12.5px;font-weight:600;
  display:inline-flex;align-items:center;gap:7px;transition:.15s;
}
.btn:hover{background:var(--panel3);border-color:#3a4757}
.btn.primary{background:linear-gradient(180deg,#f7c25c,#e0a52f);color:#1a1206;border-color:#e0a52f}
.btn.primary:hover{filter:brightness(1.06)}
.btn.ghost{background:transparent}
.btn svg{width:14px;height:14px}

/* ---------- banner ---------- */
.notice{
  margin:18px 0 0;border:1px solid rgba(242,181,68,.28);background:rgba(242,181,68,.06);
  border-radius:10px;padding:11px 14px;font-size:12.5px;color:#e8d9b6;display:flex;gap:10px;align-items:flex-start;
}
.notice b{color:var(--gold)}
.notice svg{width:15px;height:15px;flex:0 0 auto;margin-top:2px;color:var(--gold)}

/* ---------- kpi ---------- */
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:16px}
.kpi{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px 16px;position:relative;overflow:hidden}
.kpi::after{content:"";position:absolute;inset:0 auto 0 0;width:2px;background:var(--gold);opacity:.5}
.kpi .k{font-size:10.5px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim2);font-weight:600}
.kpi .v{font-family:var(--mono);font-size:23px;font-weight:600;margin-top:5px;letter-spacing:-.5px}
.kpi .s{font-size:11.5px;color:var(--dim);margin-top:2px}
.kpi.good .v{color:var(--up)} .kpi.bad .v{color:var(--down)} .kpi.gold .v{color:var(--gold)}

/* ---------- breadth ---------- */
.breadth{margin-top:12px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:13px 16px}
.breadth-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}
.breadth-top .lbl{font-size:10.5px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim2);font-weight:600}
.breadth-top .val{font-family:var(--mono);font-size:12.5px;color:var(--dim)}
.bar{height:7px;border-radius:4px;background:var(--panel3);margin-top:9px;overflow:hidden;display:flex}
.bar i{display:block;height:100%}
.bar .u{background:linear-gradient(90deg,#1fd18b,#12a06a)}
.bar .d{background:linear-gradient(90deg,#c93b4a,#ff5c6c)}

/* ---------- controls ---------- */
.controls{display:flex;gap:10px;align-items:center;margin:20px 0 12px;flex-wrap:wrap}
.tabs{display:flex;gap:4px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:4px;flex-wrap:wrap}
.tab{border:0;background:transparent;color:var(--dim);padding:6px 12px;border-radius:7px;font-size:12.5px;font-weight:600;transition:.15s}
.tab:hover{color:var(--txt)}
.tab.on{background:var(--panel3);color:var(--txt);box-shadow:inset 0 0 0 1px var(--line2)}
.search{
  flex:1 1 200px;min-width:150px;background:var(--panel);border:1px solid var(--line);border-radius:9px;
  padding:8px 12px;color:var(--txt);font-size:13px;font-family:inherit;
}
.search:focus{outline:none;border-color:#3a4757}
.search::placeholder{color:var(--dim2)}
.chip{
  border:1px solid var(--line);background:var(--panel);color:var(--dim);border-radius:8px;
  padding:7px 11px;font-size:12px;font-weight:600;display:inline-flex;gap:6px;align-items:center;
}
.chip.on{border-color:rgba(242,181,68,.5);color:var(--gold);background:rgba(242,181,68,.08)}

/* ---------- table ---------- */
.table-wrap{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow-x:auto;overflow-y:hidden}
table{width:100%;border-collapse:collapse;min-width:940px}
thead th{
  text-align:right;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);
  font-weight:700;padding:11px 12px;border-bottom:1px solid var(--line);white-space:nowrap;background:var(--panel);
  position:sticky;top:0;z-index:2;
}
thead th:first-child{text-align:left;padding-left:16px}
thead th.l{text-align:left}
tbody tr{border-bottom:1px solid rgba(30,39,51,.6);cursor:pointer;transition:background .12s}
tbody tr:hover{background:rgba(255,255,255,.025)}
tbody tr:last-child{border-bottom:0}
td{padding:10px 12px;text-align:right;white-space:nowrap;font-size:13px}
td:first-child{text-align:left;padding-left:16px}
.asset{display:flex;align-items:center;gap:10px;min-width:0}
.star{
  width:16px;height:16px;flex:0 0 auto;color:var(--dim2);background:none;border:0;padding:0;
  display:grid;place-items:center;transition:.15s;
}
.star:hover{color:var(--gold)}
.star.on{color:var(--gold)}
.star svg{width:14px;height:14px}
.sym{font-family:var(--mono);font-weight:600;font-size:13px;letter-spacing:-.2px}
.nm{font-size:11px;color:var(--dim2);max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cls{font-size:9.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--dim2);border:1px solid var(--line2);border-radius:4px;padding:1px 5px;margin-left:6px;vertical-align:1px}
.px{font-family:var(--mono);font-weight:600;font-size:13.5px}
.up{color:var(--up)} .down{color:var(--down)} .flat{color:var(--dim)}
.spark{width:96px;height:30px;display:block}
.rsi{font-family:var(--mono);font-size:12.5px;color:var(--dim)}
.rsi.hot{color:var(--down)} .rsi.cold{color:var(--blue)}
.score-cell{display:flex;align-items:center;gap:8px;justify-content:flex-end}
.score-bar{width:56px;height:5px;border-radius:3px;background:var(--panel3);overflow:hidden;flex:0 0 auto}
.score-bar i{display:block;height:100%;border-radius:3px}
.score-n{font-family:var(--mono);font-size:12px;color:var(--dim);width:22px;text-align:right}
.badge{
  display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:700;
  text-transform:uppercase;letter-spacing:.06em;padding:3px 8px;border-radius:5px;white-space:nowrap;
}
.badge.buy{background:rgba(31,209,139,.13);color:var(--up);box-shadow:inset 0 0 0 1px rgba(31,209,139,.3)}
.badge.watch{background:rgba(242,181,68,.12);color:var(--gold);box-shadow:inset 0 0 0 1px rgba(242,181,68,.28)}
.badge.wait{background:rgba(138,151,168,.1);color:var(--dim);box-shadow:inset 0 0 0 1px rgba(138,151,168,.22)}
.badge.risk{background:rgba(255,92,108,.12);color:var(--down);box-shadow:inset 0 0 0 1px rgba(255,92,108,.28)}
.bell{background:none;border:0;color:var(--dim2);padding:2px;display:grid;place-items:center}
.bell:hover{color:var(--gold)}
.bell.on{color:var(--gold)}
.bell svg{width:14px;height:14px}
.empty{padding:40px 20px;text-align:center;color:var(--dim2);font-size:13px}

/* ---------- feed ---------- */
.grid2{display:grid;grid-template-columns:1.55fr 1fr;gap:14px;margin-top:22px;align-items:start}
.card{background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden}
.card-h{padding:13px 16px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px}
.card-h h2{margin:0;font-size:12px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim);font-weight:700}
.card-b{padding:14px 16px}
.feed{max-height:420px;overflow-y:auto}
.feed-item{display:flex;gap:11px;padding:11px 0;border-bottom:1px solid rgba(30,39,51,.6)}
.feed-item:last-child{border-bottom:0}
.feed-ico{width:26px;height:26px;border-radius:7px;flex:0 0 auto;display:grid;place-items:center;font-size:12px}
.feed-ico.buy{background:rgba(31,209,139,.13);color:var(--up)}
.feed-ico.watch{background:rgba(242,181,68,.12);color:var(--gold)}
.feed-ico.info{background:rgba(74,168,255,.12);color:var(--blue)}
.feed-ico.risk{background:rgba(255,92,108,.12);color:var(--down)}
.feed-t{font-size:12.5px;line-height:1.45}
.feed-t b{font-family:var(--mono);font-weight:600}
.feed-m{font-size:10.5px;color:var(--dim2);font-family:var(--mono);margin-top:2px}

/* ---------- methodology ---------- */
.method{margin-top:22px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:20px 22px}
.method h2{margin:0 0 4px;font-size:13px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim);font-weight:700}
.method p{color:var(--dim);font-size:12.5px;margin:8px 0}
.factors{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:14px}
.factor{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:11px 13px}
.factor .fn{font-size:12px;font-weight:700;color:var(--txt)}
.factor .fw{font-family:var(--mono);font-size:10.5px;color:var(--gold);margin-top:2px}
.factor .fd{font-size:11.5px;color:var(--dim);margin-top:5px;line-height:1.45}

/* ---------- drawer ---------- */
.scrim{position:fixed;inset:0;background:rgba(3,5,8,.72);backdrop-filter:blur(3px);z-index:90;opacity:0;pointer-events:none;transition:.2s}
.scrim.on{opacity:1;pointer-events:auto}
.drawer{
  position:fixed;top:0;right:0;bottom:0;width:min(560px,100%);background:var(--panel);
  border-left:1px solid var(--line2);z-index:100;transform:translateX(102%);transition:transform .26s cubic-bezier(.4,0,.2,1);
  display:flex;flex-direction:column;
}
.drawer.on{transform:none}
.drawer-h{padding:16px 20px;border-bottom:1px solid var(--line);display:flex;align-items:flex-start;gap:12px}
.drawer-h .t{flex:1;min-width:0}
.drawer-h h3{margin:0;font-family:var(--mono);font-size:17px;letter-spacing:-.3px}
.drawer-h .sub{font-size:12px;color:var(--dim);margin-top:2px}
.x{background:none;border:1px solid var(--line2);color:var(--dim);width:30px;height:30px;border-radius:8px;display:grid;place-items:center;flex:0 0 auto}
.x:hover{color:var(--txt);border-color:#3a4757}
.drawer-b{padding:18px 20px 30px;overflow-y:auto;flex:1}
.big-chart{width:100%;height:190px;display:block;background:var(--panel2);border:1px solid var(--line);border-radius:10px}
.price-row{display:flex;align-items:baseline;gap:12px;margin:16px 0 4px;flex-wrap:wrap}
.price-row .p{font-family:var(--mono);font-size:30px;font-weight:600;letter-spacing:-1px}
.price-row .c{font-family:var(--mono);font-size:14px;font-weight:600}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:16px}
.stat{background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:9px 11px}
.stat .k{font-size:9.5px;text-transform:uppercase;letter-spacing:.09em;color:var(--dim2);font-weight:700}
.stat .v{font-family:var(--mono);font-size:13px;margin-top:3px}
.sec-t{font-size:10.5px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim2);font-weight:700;margin:22px 0 10px}
.brk{display:flex;flex-direction:column;gap:7px}
.brk-row{display:grid;grid-template-columns:1fr 54px;gap:10px;align-items:center;font-size:12px}
.brk-row .lbl{color:var(--dim);line-height:1.35}
.brk-row .val{font-family:var(--mono);text-align:right;font-weight:600}
.verdict{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:13px 15px;margin-top:14px;font-size:12.5px;color:var(--dim);line-height:1.55}
.verdict b{color:var(--txt)}
.alert-form{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;margin-top:10px}
.alert-form select,.alert-form input{
  background:var(--panel2);border:1px solid var(--line2);color:var(--txt);border-radius:8px;
  padding:8px 10px;font-size:12.5px;font-family:inherit;min-width:0;
}
.alert-form input{font-family:var(--mono)}
.alert-form select:focus,.alert-form input:focus{outline:none;border-color:#3a4757}
.alist{margin-top:10px;display:flex;flex-direction:column;gap:6px}
.aitem{display:flex;align-items:center;gap:9px;background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:7px 10px;font-size:12px}
.aitem .g{flex:1;font-family:var(--mono);color:var(--dim)}
.aitem button{background:none;border:0;color:var(--dim2);padding:0;display:grid;place-items:center}
.aitem button:hover{color:var(--down)}

/* ---------- modal ---------- */
.modal{position:fixed;inset:0;z-index:110;display:none;overflow-y:auto;padding:20px}
.modal.on{display:flex;align-items:flex-start;justify-content:center}
.modal-c{background:var(--panel);border:1px solid var(--line2);border-radius:14px;width:min(460px,100%);margin:auto;box-shadow:0 30px 80px -20px rgba(0,0,0,.8)}
.modal-h{padding:16px 20px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between}
.modal-h h3{margin:0;font-size:14px}
.modal-b{padding:16px 20px 18px}
.field{margin-bottom:12px}
.field label{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:var(--dim2);font-weight:700;margin-bottom:6px}
.field select,.field input[type=number]{
  width:100%;background:var(--panel2);border:1px solid var(--line2);color:var(--txt);
  border-radius:8px;padding:9px 11px;font-size:13px;font-family:inherit;
}
.field .hint{font-size:11px;color:var(--dim2);margin-top:5px;line-height:1.4}
.switch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid rgba(30,39,51,.7)}
.switch:last-of-type{border-bottom:0}
.switch .sl{font-size:13px}
.switch .sd{font-size:11px;color:var(--dim2);margin-top:1px}
.tg{width:40px;height:22px;border-radius:12px;background:var(--panel3);border:1px solid var(--line2);position:relative;flex:0 0 auto;transition:.18s}
.tg::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--dim);transition:.18s}
.tg.on{background:rgba(31,209,139,.25);border-color:rgba(31,209,139,.5)}
.tg.on::after{left:20px;background:var(--up)}

/* ---------- toast ---------- */
.toasts{position:fixed;bottom:20px;right:20px;z-index:120;display:flex;flex-direction:column;gap:9px;max-width:340px}
.toast{
  background:var(--panel3);border:1px solid var(--line2);border-left:3px solid var(--gold);
  border-radius:9px;padding:11px 14px;font-size:12.5px;box-shadow:0 14px 40px -12px rgba(0,0,0,.8);
  animation:slidein .25s ease-out;
}
.toast.buy{border-left-color:var(--up)}
.toast.risk{border-left-color:var(--down)}
.toast b{display:block;font-size:12px;margin-bottom:2px}
.toast span{color:var(--dim);font-size:11.5px}
@keyframes slidein{from{transform:translateX(20px);opacity:0}to{transform:none;opacity:1}}

footer{margin-top:34px;padding-top:20px;border-top:1px solid var(--line);color:var(--dim2);font-size:11.5px;line-height:1.6}
footer b{color:var(--dim)}
.disc{border:1px solid rgba(255,92,108,.22);background:rgba(255,92,108,.05);border-radius:9px;padding:12px 14px;margin-top:14px;color:#e3b9be;font-size:11.5px}

@media(max-width:1080px){
  .kpis{grid-template-columns:repeat(2,1fr)}
  .grid2{grid-template-columns:1fr}
}
@media(max-width:640px){
  .wrap{padding:0 13px 50px}
  .topbar-in{padding:10px 13px;gap:10px}
  .brand h1{font-size:13px}
  .brand span{display:none}
  .clock{font-size:11.5px}
  .kpis{grid-template-columns:1fr 1fr;gap:9px}
  .kpi{padding:11px 12px}
  .kpi .v{font-size:19px}
  .stats{grid-template-columns:1fr 1fr}
  .alert-form{grid-template-columns:1fr 1fr}
  .alert-form button{grid-column:1/-1}
  .toasts{left:13px;right:13px;max-width:none}
  .drawer{width:100%}
  .gate-card{padding:22px 18px}
}

/* ---------- gate / login ---------- */
.gate{
  position:fixed;inset:0;z-index:200;display:none;place-items:center;padding:20px;overflow:auto;
  background:radial-gradient(900px 520px at 18% -10%,rgba(242,181,68,.11),transparent 62%),
             radial-gradient(700px 460px at 88% 4%,rgba(74,168,255,.08),transparent 60%),#07090c;
}
.gate.on{display:grid}
.gate-card{
  width:100%;max-width:400px;background:var(--panel);border:1px solid var(--line2);
  border-radius:16px;padding:28px 26px;box-shadow:0 40px 90px -40px #000,0 0 0 1px rgba(242,181,68,.06);
}
.gate-logo{
  width:44px;height:44px;border-radius:12px;display:grid;place-items:center;margin-bottom:16px;
  background:linear-gradient(150deg,#f2b544,#c07d10);box-shadow:0 0 0 1px rgba(242,181,68,.35),0 10px 26px -12px rgba(242,181,68,.8);
}
.gate-logo svg{width:24px;height:24px}
.gate-card h2{margin:0;font-size:19px;letter-spacing:.02em}
.gate-card .sub{font-size:12.5px;color:var(--dim);margin:5px 0 20px;line-height:1.5}
.gate-card label{display:block;font-size:10.5px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim2);font-weight:700;margin:13px 0 6px}
.gate-card input{
  width:100%;background:var(--panel2);border:1px solid var(--line2);border-radius:9px;
  padding:10px 12px;color:var(--txt);font-size:13.5px;font-family:inherit;
  line-height:1.45;min-height:42px;display:block;
}
.gate-card input:focus{outline:none;border-color:rgba(242,181,68,.55);box-shadow:0 0 0 3px rgba(242,181,68,.10)}
.gate-err{min-height:17px;font-size:12px;color:var(--down);margin-top:10px;line-height:1.4}
.gate-card .btn{width:100%;justify-content:center;margin-top:6px;padding:10px 14px;font-size:13.5px}
.gate-note{
  margin-top:18px;padding-top:14px;border-top:1px solid var(--line);
  font-size:11px;color:var(--dim2);line-height:1.55;
}
.gate-note b{color:var(--dim)}
.gate-hide{display:none !important}

/* ---------- simulazione ---------- */
.sim-explain{
  background:rgba(74,168,255,.06);border:1px solid rgba(74,168,255,.22);border-radius:9px;
  padding:11px 13px;font-size:12.5px;line-height:1.6;color:var(--dim);margin-bottom:14px;
}
.sim-explain b{color:var(--txt)}
.sim-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}
.sim-kpi{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:10px 12px;min-width:0}
.sim-kpi .k{font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700}
.sim-kpi .v{font-family:var(--mono);font-size:16px;font-weight:600;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sim-kpi .s{font-size:11px;color:var(--dim2);margin-top:2px;font-family:var(--mono)}
.sim-chart-wrap{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:11px 12px 6px;margin-bottom:14px}
.sim-chart-h{display:flex;justify-content:space-between;gap:10px;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700;margin-bottom:6px}
.sim-chart-h span:last-child{font-family:var(--mono);letter-spacing:0;text-transform:none;font-weight:600}
#simChart{display:block;width:100%;height:150px}
.sim-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.sim-sub{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700;margin-bottom:7px}
.sim-ops{font-size:12px}
.sim-op{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid rgba(30,39,51,.55);min-width:0}
.sim-op:last-child{border-bottom:0}
.sim-op .tag{font-size:9px;font-weight:800;letter-spacing:.06em;padding:2px 5px;border-radius:4px;flex:0 0 auto}
.sim-op .tag.b{background:rgba(31,209,139,.16);color:var(--up);border:1px solid rgba(31,209,139,.35)}
.sim-op .tag.s{background:rgba(255,92,108,.14);color:var(--down);border:1px solid rgba(255,92,108,.32)}
.sim-op .nm{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dim)}
.sim-op .nm b{color:var(--txt);font-family:var(--mono);font-size:11.5px;font-weight:600}
.sim-op .px{font-family:var(--mono);font-size:11.5px;white-space:nowrap;color:var(--dim2)}
.sim-op .pl{font-family:var(--mono);font-size:11.5px;font-weight:700;white-space:nowrap;min-width:56px;text-align:right}
.sim-hist{font-size:12px}
.sim-hrow{display:grid;grid-template-columns:64px 1fr 74px 78px;gap:8px;padding:6px 0;border-bottom:1px solid rgba(30,39,51,.5);align-items:center}
.sim-hrow:last-child{border-bottom:0}
.sim-hrow.h{font-size:9.5px;text-transform:uppercase;letter-spacing:.09em;color:var(--dim2);font-weight:700;border-bottom:1px solid var(--line2)}
.sim-hrow .t{font-family:var(--mono);color:var(--dim2);font-size:11px}
.sim-hrow .d{color:var(--dim);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px}
.sim-hrow .n{font-family:var(--mono);text-align:right;font-size:11.5px}
.sim-hrow .v{font-family:var(--mono);text-align:right;font-weight:600;font-size:11.5px}
@media(max-width:640px){
  .sim-kpis{grid-template-columns:1fr 1fr}
  .sim-cols{grid-template-columns:1fr}
  .sim-hrow{grid-template-columns:52px 1fr 62px}
  .sim-hrow .n{display:none}
  .sim-op{flex-wrap:wrap;gap:4px 6px}
  .sim-op .nm{flex:1 1 100%;max-width:none;order:3;font-size:11px}
  .sim-op .px{order:2;margin-left:auto}
  .sim-op .pl{order:4;min-width:0;text-align:left}
}

/* ---------- segnali / resoconto ---------- */
.sig-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(30,39,51,.55)}
.sig-row:last-child{border-bottom:0}
.sig-row .s{font-family:var(--mono);font-size:12.5px;font-weight:600;min-width:62px}
.sig-row .n{font-size:11.5px;color:var(--dim);flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sig-row .c{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--dim2);font-weight:700}
.sig-row .sc{font-family:var(--mono);font-size:12.5px;font-weight:700;color:var(--up);min-width:30px;text-align:right}
.rep-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.rep-cell{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:9px 11px}
.rep-cell .k{font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700}
.rep-cell .v{font-family:var(--mono);font-size:15px;font-weight:600;margin-top:3px}
.rep-line{display:flex;justify-content:space-between;gap:10px;font-size:12px;padding:5px 0;border-bottom:1px solid rgba(30,39,51,.5)}
.rep-sec{margin-top:14px;margin-bottom:6px;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700;padding-top:10px;border-top:1px solid var(--line2)}
.rep-actions{display:flex;gap:9px;margin-top:14px}
.rep-note{font-size:11px;line-height:1.5;color:var(--dim2);margin-top:9px;padding:9px 11px;background:var(--panel2);border:1px solid var(--line);border-radius:8px}
.rep-note b{color:var(--dim)}
.rep-line:last-child{border-bottom:0}
.rep-line .l{color:var(--dim);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rep-line .r{font-family:var(--mono);white-space:nowrap}

/* ---------- server GitHub sempre attivo ---------- */
.srv-st{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--dim);font-family:var(--mono)}
.srv-tabs{display:flex;gap:6px;margin:16px 0 8px}
.srv-tabs button{border:1px solid var(--line2);background:var(--panel2);color:var(--dim);padding:5px 12px;border-radius:7px;font-size:12px;font-weight:600}
.srv-tabs button.on{color:var(--txt);border-color:var(--gold);background:var(--panel3)}
.srv-scroll{overflow-x:auto}
.srv-tbl{width:100%;border-collapse:collapse;font-family:var(--mono);font-size:12px;min-width:520px}
.srv-tbl th{font-size:9.5px;text-transform:uppercase;letter-spacing:.1em;color:var(--dim2);font-weight:700;text-align:right;padding:6px 8px}
.srv-tbl td{text-align:right;padding:6px 8px;border-top:1px solid rgba(30,39,51,.6)}
.srv-tbl th:first-child,.srv-tbl td:first-child{text-align:left}
.srv-tbl tr.tot td{border-top:1px solid var(--line2);font-weight:700}
.srv-box{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:12px 14px;margin-top:14px;font-size:12.5px;color:var(--dim);line-height:1.7}
.srv-box b{color:var(--txt)}
.srv-btn{border:1px solid var(--line2);background:var(--panel2);color:var(--dim);padding:4px 10px;border-radius:7px;font-size:11px;font-weight:600;margin-right:6px}
.srv-btn:hover{color:var(--txt);border-color:var(--gold)}
.srv-btn:disabled{opacity:.5}
.srv-badge{display:inline-block;font-size:10px;font-weight:800;letter-spacing:.08em;padding:2px 7px;border-radius:5px;margin-right:6px}
.srv-badge.paper{background:rgba(74,168,255,.14);color:var(--blue);border:1px solid rgba(74,168,255,.35)}
.srv-badge.live{background:rgba(255,92,108,.14);color:var(--down);border:1px solid rgba(255,92,108,.4)}
.srv-badge.off{background:var(--panel3);color:var(--dim2);border:1px solid var(--line2)}
@media(max-width:700px){#srvCard .sim-kpis{grid-template-columns:repeat(2,1fr)}}
</style>
</head>
<body>

<div class="gate" id="gate">
  <div class="gate-card">
    <div class="gate-logo">
      <svg viewBox="0 0 24 24" fill="none" stroke="#1a1206" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-6 4 4 4-7 5 5"/><circle cx="21" cy="13" r="1.6" fill="#1a1206" stroke="none"/></svg>
    </div>
    <h2 id="gateTitle">Market Radar</h2>
    <p class="sub" id="gateSub">Accesso privato: i dati sono cifrati e si aprono solo con utente e password.</p>
    <form id="gateForm" autocomplete="off" novalidate>
      <label for="gateUser">Utente</label>
      <input id="gateUser" type="text" autocomplete="username" spellcheck="false" placeholder="il tuo nome utente">
      <label for="gatePass">Password</label>
      <input id="gatePass" type="password" autocomplete="current-password" placeholder="la tua password">
      <div id="gateRepoWrap" class="gate-hide">
        <label for="gateRepo">Repository GitHub (utente/repo)</label>
        <input id="gateRepo" type="text" spellcheck="false" autocomplete="off" placeholder="es. mario/market-radar">
      </div>
      <div id="gatePass2Wrap" class="gate-hide">
        <label for="gatePass2">Ripeti la password</label>
        <input id="gatePass2" type="password" autocomplete="new-password" placeholder="ripeti la password">
      </div>
      <div class="gate-err" id="gateErr"></div>
      <button class="btn primary" type="submit" id="gateBtn">Entra</button>
    </form>
    <div class="gate-note" id="gateNote"><b>Come funziona.</b> I dati stanno sul server Cloudflare e si leggono solo con utente e password: la verifica avviene sul server, il link da solo non mostra nulla. Usa una password lunga (una frase di 4 parole o pi\xF9) e non perderla.</div>
  </div>
</div>

<div class="topbar">
  <div class="topbar-in">
    <div class="brand">
      <div class="logo">
        <svg viewBox="0 0 24 24" fill="none" stroke="#1a1206" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-6 4 4 4-7 5 5"/><circle cx="21" cy="13" r="1.6" fill="#1a1206" stroke="none"/></svg>
      </div>
      <div>
        <h1>Market Radar</h1>
        <span>Mercati globali \xB7 segnali trasparenti</span>
      </div>
    </div>
    <div class="spacer"></div>
    <div class="status"><span class="dot pulse" id="dot"></span><span id="statusTxt">Connessione\u2026</span></div>
    <div class="clock" id="clock">--:--:--</div>
    <button class="btn" id="btnRefresh" title="Aggiorna ora">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>
      <span id="refreshLbl">Aggiorna</span>
    </button>
    <button class="btn ghost" id="btnLock" title="Blocca sessione">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
    </button>
    <button class="btn ghost" id="btnSettings" title="Impostazioni">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a1.7 1.7 0 0 0-1.6-1H1a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 3 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3a1.7 1.7 0 0 0 1-1.6V1a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 3a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 9v.1a1.7 1.7 0 0 0 1.6 1H23a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>
    </button>
  </div>
</div>

<div class="wrap">

  <div class="notice">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/></svg>
    <div><b>Come funziona davvero.</b> Il cruscotto copre <b>tutti i mercati globali</b>: azioni di USA, Europa, Asia-Pacifico, Americhe e Africa; ETF; indici di oltre 40 paesi; materie prime; valute; e 40 criptovalute. I dati arrivano da fonti pubbliche gratuite (Yahoo Finance e CoinGecko) e possono avere ritardi: le quotazioni USA sono tipicamente a 15 minuti, le crypto a 1\u20132 minuti. Ogni ciclo (<b>5 minuti</b>) il cruscotto interroga tutti i mercati e invia <b>una notifica con gli strumenti in segnale di ingresso in quel momento</b>, con nome e punteggio. A mezzanotte produce il <b>resoconto giornaliero</b> di profitti e perdite del portafoglio virtuale. La <b>simulazione di investimento</b> lavora su cicli da 5 minuti: compra 1.000 unit\xE0 virtuali sugli strumenti che entrano in segnale, vende quando escono, e mostra ciclo per ciclo cosa \xE8 successo e come cambia il capitale. Tutto funziona <b>mentre la pagina \xE8 aperta</b>: un sito statico non pu\xF2 girare a browser chiuso. I segnali sono un filtro quantitativo trasparente, non un ordine di acquisto n\xE9 una previsione.</div>
  </div>

  <div class="kpis">
    <div class="kpi gold">
      <div class="k">Segnali di ingresso</div>
      <div class="v" id="kBuy">\u2014</div>
      <div class="s" id="kBuyS">in attesa dei dati</div>
    </div>
    <div class="kpi good">
      <div class="k">Miglior candidato</div>
      <div class="v" id="kBest" style="font-size:17px">\u2014</div>
      <div class="s" id="kBestS">\u2014</div>
    </div>
    <div class="kpi bad">
      <div class="k">Pi\xF9 debole</div>
      <div class="v" id="kWorst" style="font-size:17px">\u2014</div>
      <div class="s" id="kWorstS">\u2014</div>
    </div>
    <div class="kpi">
      <div class="k">Prossimo aggiornamento</div>
      <div class="v" id="kNext">\u2014</div>
      <div class="s" id="kNextS">auto ogni 60 s</div>
    </div>
  </div>

  <div class="breadth">
    <div class="breadth-top">
      <span class="lbl">Ampiezza del mercato \xB7 variazione 24 h</span>
      <span class="val" id="breadthTxt">\u2014</span>
    </div>
    <div class="bar"><i class="u" id="barUp" style="width:50%"></i><i class="d" id="barDown" style="width:50%"></i></div>
  </div>

  <div class="card" id="srvCard" style="margin-bottom:16px">
    <div class="card-h">
      <h2>Server sempre attivo &middot; Cloudflare</h2>
      <span class="srv-st"><button id="srvRunBtn" class="srv-btn" type="button">Aggiorna ora</button><button id="srvResetBtn" class="srv-btn" type="button">Azzera</button><span class="dot" id="srvDot"></span><span id="srvStat">non collegato</span></span>
    </div>
    <div class="card-b" id="srvBody"><div class="empty" style="padding:18px 0">Collegamento in corso&hellip;</div></div>
  </div>

  <div class="card" id="simCard">
    <div class="card-h">
      <h2>Simulazione di investimento &middot; cicli da 5 minuti</h2>
      <span class="num" style="font-size:11px;color:var(--dim2)" id="simCycleLbl">&mdash;</span>
    </div>
    <div class="card-b">
      <div class="sim-explain">
        <b>Come funziona, in due righe.</b> Ogni <b>5 minuti</b> la simulazione guarda tutti i mercati. Se uno strumento <b>entra in segnale di ingresso</b> compra 1.000 unit&agrave; virtuali a quel prezzo; se <b>esce dal segnale</b> vende e registra il guadagno o la perdita. Il capitale parte da <b>10.000 unit&agrave; virtuali</b> e cambia solo per effetto di questi acquisti e vendite. Nessun denaro vero, nessun ordine inviato a un broker.
      </div>
      <div style="display:flex;gap:9px;margin-bottom:14px;flex-wrap:wrap">
        <button class="btn" id="simNow" style="font-size:12px">Esegui un ciclo adesso</button>
        <button class="btn ghost" id="simReset" style="font-size:12px">Azzera simulazione</button>
      </div>
      <div class="sim-kpis">
        <div class="sim-kpi"><div class="k">Capitale iniziale</div><div class="v" id="simStart">10.000</div><div class="s">unit&agrave; virtuali</div></div>
        <div class="sim-kpi"><div class="k">Valore attuale</div><div class="v" id="simValue">&mdash;</div><div class="s" id="simDelta">&mdash;</div></div>
        <div class="sim-kpi"><div class="k">Realizzato / aperto</div><div class="v" id="simSplit" style="font-size:13px">&mdash;</div><div class="s">chiuso / non chiuso</div></div>
        <div class="sim-kpi"><div class="k">Posizioni aperte</div><div class="v" id="simOpen">&mdash;</div><div class="s" id="simOpenS">su 10 disponibili</div></div>
      </div>
      <div class="sim-chart-wrap">
        <div class="sim-chart-h"><span>Andamento del capitale, ciclo per ciclo</span><span id="simChartLbl">&mdash;</span></div>
        <canvas id="simChart" width="900" height="150"></canvas>
      </div>
      <div class="sim-cols">
        <div>
          <div class="sim-sub">Ultimo ciclo &middot; cosa &egrave; successo</div>
          <div id="simLastOps" class="sim-ops"><div class="empty" style="padding:14px 0">In attesa del primo ciclo da 5 minuti&hellip;</div></div>
        </div>
        <div>
          <div class="sim-sub">Posizioni aperte adesso</div>
          <div id="simPos" class="sim-ops"><div class="empty" style="padding:14px 0">Nessuna posizione aperta.</div></div>
        </div>
      </div>
      <div class="sim-sub" style="margin-top:16px">Storico dei cicli</div>
      <div id="simHist" class="sim-hist"><div class="empty" style="padding:12px 0">Lo storico si popola dopo il primo ciclo.</div></div>
    </div>
  </div>

  <div class="controls">
    <div class="tabs" id="tabs">
      <button class="tab on" data-cls="all">Tutti</button>
      <button class="tab" data-cls="Azioni">Azioni</button>
      <button class="tab" data-cls="ETF">ETF</button>
      <button class="tab" data-cls="Indici">Indici</button>
      <button class="tab" data-cls="Materie prime">Materie prime</button>
      <button class="tab" data-cls="Valute">Valute</button>
      <button class="tab" data-cls="Crypto">Crypto</button>
    </div>
    <input class="search" id="search" type="search" placeholder="Cerca simbolo o nome\u2026" autocomplete="off">
    <button class="chip" id="chipStar">
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9z"/></svg>
      Solo watchlist
    </button>
    <button class="chip" id="chipBuy">Solo segnali</button>
  </div>

  <div class="controls" style="margin-top:0">
    <span style="font-size:10.5px;text-transform:uppercase;letter-spacing:.11em;color:var(--dim2);font-weight:700">Regione</span>
    <div class="tabs" id="regions">
      <button class="tab on" data-reg="all">Tutte</button>
      <button class="tab" data-reg="USA">USA</button>
      <button class="tab" data-reg="Europa">Europa</button>
      <button class="tab" data-reg="Asia">Asia-Pacifico</button>
      <button class="tab" data-reg="Americhe">Americhe</button>
      <button class="tab" data-reg="Africa">Africa</button>
      <button class="tab" data-reg="Globale">Globale</button>
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>Strumento</th>
          <th>Prezzo</th>
          <th>24 h</th>
          <th>7 g</th>
          <th class="l">Andamento</th>
          <th>RSI</th>
          <th>Score</th>
          <th>Segnale</th>
          <th></th>
        </tr>
      </thead>
      <tbody id="tbody">
        <tr><td colspan="9" class="empty">Caricamento dei mercati\u2026</td></tr>
      </tbody>
    </table>
  </div>

  <div class="grid2">
    <div class="card">
      <div class="card-h">
        <h2>Segnali di ingresso adesso</h2>
        <span class="num" style="font-size:11px;color:var(--dim2)" id="sigCount">\\u2014</span>
      </div>
      <div class="card-b" id="sigBody">
        <div class="empty" style="padding:20px 0">In attesa del primo ciclo\\u2026</div>
      </div>
    </div>

    <div class="card">
      <div class="card-h">
        <h2>Resoconto giornaliero</h2>
        <span class="num" style="font-size:11px;color:var(--dim2)" id="repDate">\\u2014</span>
      </div>
      <div class="card-b" id="repBody">
        <div class="empty" style="padding:20px 0">Il primo resoconto arriva a mezzanotte, oppure generalo ora dal pulsante qui sotto.</div>
        <button class="btn" id="repNow" style="margin-top:10px;width:100%;justify-content:center">Genera resoconto ora</button>
      </div>
    </div>
  </div>

  <div class="grid2">
    <div class="card">
      <div class="card-h">
        <h2>Registro avvisi</h2>
        <span class="num" style="font-size:11px;color:var(--dim2)" id="feedCount">0 eventi</span>
      </div>
      <div class="card-b feed" id="feed">
        <div class="empty" style="padding:24px 0">Nessun avviso ancora. Il registro si popola quando un segnale cambia stato o un prezzo tocca una soglia che hai impostato.</div>
      </div>
    </div>

    <div class="card">
      <div class="card-h"><h2>Stato delle fonti</h2></div>
      <div class="card-b" id="sources" style="font-size:12.5px;color:var(--dim)">
        <div style="display:flex;justify-content:space-between;padding:6px 0"><span>Yahoo Finance (azioni, ETF, indici, commodity, FX)</span><span class="num" id="srcY">\u2014</span></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid rgba(30,39,51,.6)"><span>CoinGecko (criptovalute)</span><span class="num" id="srcC">\u2014</span></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid rgba(30,39,51,.6)"><span>Ultimo ciclo completo</span><span class="num" id="srcT">\u2014</span></div>
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-top:1px solid rgba(30,39,51,.6)"><span>Strumenti monitorati</span><span class="num" id="srcN">\u2014</span></div>
      </div>
    </div>
  </div>

  <div class="method">
    <h2>Metodologia del punteggio</h2>
    <p>Ogni strumento riceve un punteggio da 0 a 100 costruito sommando cinque fattori, ognuno calcolato sui dati scaricati in quel momento. Nessun fattore \xE8 nascosto: qui sotto trovi il peso esatto di ciascuno, e nel pannello di dettaglio di ogni strumento vedi il contributo che ha dato al suo punteggio.</p>
    <div class="factors">
      <div class="factor">
        <div class="fn">Struttura di trend</div>
        <div class="fw">peso \xB12</div>
        <div class="fd">Confronto tra prezzo e medie mobili (20/50 giorni per azioni e indici, 24/120 ore per le crypto). Prezzo sopra entrambe e media breve sopra la lunga vale il massimo.</div>
      </div>
      <div class="factor">
        <div class="fn">RSI a 14 periodi</div>
        <div class="fw">peso \xB11,5</div>
        <div class="fd">Zona 45\u201365 premiata, ipercomprato sopra 75 penalizzato, ipervenduto profondo sotto 30 trattato con cautela perch\xE9 pu\xF2 essere una tendenza in caduta.</div>
      </div>
      <div class="factor">
        <div class="fn">Momento a 7 giorni</div>
        <div class="fw">peso \xB11</div>
        <div class="fd">Variazione percentuale a una settimana: premia l'accelerazione, penalizza il deterioramento rapido.</div>
      </div>
      <div class="factor">
        <div class="fn">Distanza dai massimi</div>
        <div class="fw">peso \xB11</div>
        <div class="fd">Scarto dal massimo a 52 settimane (o dall'all-time high per le crypto). Un margine di recupero ragionevole vale pi\xF9 di un prezzo incollato ai massimi.</div>
      </div>
      <div class="factor">
        <div class="fn">Volatilit\xE0 realizzata</div>
        <div class="fw">peso \u22121</div>
        <div class="fd">Deviazione standard dei rendimenti giornalieri annualizzata. Sopra il 60% il punteggio viene ridotto: stesso segnale, rischio molto diverso.</div>
      </div>
    </div>
    <p style="margin-top:14px">Soglie: <b style="color:var(--up)">Ingresso</b> da 68 in su, <b style="color:var(--gold)">Osserva</b> tra 50 e 67, <b style="color:var(--dim)">Attendi</b> sotto 50. Un RSI superiore a 78 declassa automaticamente un "Ingresso" a "Osserva", per non segnalare un ingresso su un titolo gi\xE0 in ipercomprato estremo.</p>
  </div>

  <footer>
    <b>Market Radar</b> \u2014 cruscotto indipendente, nessuna affiliazione con Yahoo, CoinGecko o gli emittenti citati. I dati sono forniti "cos\xEC come sono" dalle fonti pubbliche e possono essere incompleti, ritardati o errati. Le notifiche del browser richiedono il permesso esplicito e funzionano solo con la pagina aperta.
    <div class="disc">
      <b>Avvertenza.</b> Questo strumento non fornisce consulenza finanziaria personalizzata e non esegue ordini. I punteggi sono un esercizio quantitativo su dati storici: non prevedono il futuro e non garantiscono alcun risultato. Prima di investire valuta il tuo profilo di rischio e, se serve, rivolgiti a un consulente abilitato.
    </div>
  </footer>
</div>

<div class="scrim" id="scrim"></div>

<aside class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer-h">
    <div class="t">
      <h3 id="dSym">\u2014</h3>
      <div class="sub" id="dName">\u2014</div>
    </div>
    <button class="x" id="dClose" aria-label="Chiudi">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
  </div>
  <div class="drawer-b" id="dBody"></div>
</aside>

<div class="modal" id="modal">
  <div class="modal-c">
    <div class="modal-h">
      <h3>Impostazioni</h3>
      <button class="x" id="mClose" aria-label="Chiudi">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="modal-b">
      <div class="field">
        <label for="setInterval">Cadenza di aggiornamento</label>
        <select id="setInterval">
          <option value="300">Ogni 5 minuti (predefinito)</option>
          <option value="60">Ogni minuto</option>
          <option value="900">Ogni 15 minuti</option>
          <option value="3600">Ogni ora</option>
        </select>
        <div class="hint">Ogni ciclo interroga tutti i mercati in parallelo e invia la notifica \\u00abDove investire\\u00bb con gli strumenti in segnale di ingresso. Le fonti gratuite hanno limiti di richieste: sotto il minuto gli errori aumentano.</div>
      </div>
      <div class="field">
        <label for="setThreshold">Soglia per l'avviso di ingresso</label>
        <select id="setThreshold">
          <option value="68">68 \u2014 equilibrata</option>
          <option value="75">75 \u2014 selettiva</option>
          <option value="60">60 \u2014 sensibile</option>
        </select>
        <div class="hint">Sotto questa soglia non viene generato alcun avviso, anche se il punteggio sale.</div>
      </div>
      <div class="field" style="display:none">
        <label for="setServer">Server GitHub sempre attivo (utente/repo)</label>
        <input id="setServer" type="text" spellcheck="false" autocomplete="off" placeholder="es. mario/market-radar" style="width:100%;padding:9px 11px;border-radius:8px;border:1px solid var(--line2);background:var(--panel2);color:var(--txt);font-family:var(--mono);font-size:13px">
        <div class="hint">Se il cruscotto &egrave; pubblicato su GitHub Pages il repository viene riconosciuto da solo. Il server gira anche a computer spento; qui si legge soltanto il suo stato.</div>
      </div>
      <div class="switch">
        <div><div class="sl">Notifiche di sistema</div><div class="sd">Avviso del browser quando un segnale cambia</div></div>
        <button class="tg" id="tgNotif" aria-label="Notifiche"></button>
      </div>
      <div class="switch">
        <div><div class="sl">Segnale acustico</div><div class="sd">Un breve tono all'arrivo di un avviso</div></div>
        <button class="tg" id="tgSound" aria-label="Suono"></button>
      </div>
      <div class="switch">
        <div><div class="sl">Notifica a ogni ciclo</div><div class="sd">A ogni aggiornamento: strumenti in ingresso con nome e punteggio</div></div>
        <button class="tg" id="tgCycle" aria-label="Notifica di ciclo"></button>
      </div>
      <div class="switch">
        <div><div class="sl">Resoconto giornaliero</div><div class="sd">A mezzanotte: profitti e perdite del portafoglio virtuale</div></div>
        <button class="tg" id="tgReport" aria-label="Resoconto giornaliero"></button>
      </div>
      <div class="switch">
        <div><div class="sl">Digest orario</div><div class="sd">Un riepilogo nel registro allo scoccare di ogni ora</div></div>
        <button class="tg" id="tgDigest" aria-label="Digest"></button>
      </div>
      <div style="margin-top:18px;display:flex;gap:9px">
        <button class="btn primary" id="mSave" style="flex:1;justify-content:center">Salva</button>
        <button class="btn" id="mReset">Azzera registro</button>
      </div>
    </div>
  </div>
</div>

<div class="toasts" id="toasts"></div>

<script>
"use strict";

/* ============================================================
   CONFIGURAZIONE STRUMENTI
   ============================================================ */
/* [simbolo, etichetta, classe, regione] */
const EQUITIES = [
  // --- Stati Uniti ---
  ["AAPL","Apple","Azioni","USA"],["MSFT","Microsoft","Azioni","USA"],["NVDA","NVIDIA","Azioni","USA"],
  ["TSLA","Tesla","Azioni","USA"],["AMZN","Amazon","Azioni","USA"],["GOOGL","Alphabet","Azioni","USA"],
  ["META","Meta Platforms","Azioni","USA"],["AMD","AMD","Azioni","USA"],["AVGO","Broadcom","Azioni","USA"],
  ["JPM","JPMorgan Chase","Azioni","USA"],["XOM","Exxon Mobil","Azioni","USA"],["UNH","UnitedHealth","Azioni","USA"],
  ["NFLX","Netflix","Azioni","USA"],["ORCL","Oracle","Azioni","USA"],["CRM","Salesforce","Azioni","USA"],
  ["WMT","Walmart","Azioni","USA"],["JNJ","Johnson & Johnson","Azioni","USA"],["PG","Procter & Gamble","Azioni","USA"],
  ["KO","Coca-Cola","Azioni","USA"],["DIS","Disney","Azioni","USA"],["BA","Boeing","Azioni","USA"],
  ["CAT","Caterpillar","Azioni","USA"],["GS","Goldman Sachs","Azioni","USA"],["V","Visa","Azioni","USA"],
  ["MA","Mastercard","Azioni","USA"],["INTC","Intel","Azioni","USA"],["QCOM","Qualcomm","Azioni","USA"],
  ["MU","Micron","Azioni","USA"],["PLTR","Palantir","Azioni","USA"],["COIN","Coinbase","Azioni","USA"],
  // --- Europa ---
  ["ASML.AS","ASML","Azioni","Europa"],["SAP.DE","SAP","Azioni","Europa"],["SIE.DE","Siemens","Azioni","Europa"],
  ["ALV.DE","Allianz","Azioni","Europa"],["MC.PA","LVMH","Azioni","Europa"],["OR.PA","L'Or\\u00e9al","Azioni","Europa"],
  ["TTE.PA","TotalEnergies","Azioni","Europa"],["AIR.PA","Airbus","Azioni","Europa"],
  ["NESN.SW","Nestl\\u00e9","Azioni","Europa"],["NOVN.SW","Novartis","Azioni","Europa"],["ROG.SW","Roche","Azioni","Europa"],
  ["UBSG.SW","UBS","Azioni","Europa"],["SHEL.L","Shell","Azioni","Europa"],["AZN.L","AstraZeneca","Azioni","Europa"],
  ["HSBC.L","HSBC","Azioni","Europa"],["ULVR.L","Unilever","Azioni","Europa"],["BP.L","BP","Azioni","Europa"],
  ["RIO.L","Rio Tinto","Azioni","Europa"],["BARC.L","Barclays","Azioni","Europa"],["ENEL.MI","Enel","Azioni","Europa"],
  ["ENI.MI","Eni","Azioni","Europa"],["ISP.MI","Intesa Sanpaolo","Azioni","Europa"],["UCG.MI","UniCredit","Azioni","Europa"],
  ["SAN.MC","Banco Santander","Azioni","Europa"],["ITX.MC","Inditex","Azioni","Europa"],
  // --- Asia e Pacifico ---
  ["7203.T","Toyota","Azioni","Asia"],["6758.T","Sony","Azioni","Asia"],["9984.T","SoftBank","Azioni","Asia"],
  ["6861.T","Keyence","Azioni","Asia"],["005930.KS","Samsung Electronics","Azioni","Asia"],
  ["000660.KS","SK Hynix","Azioni","Asia"],["TSM","TSMC (ADR)","Azioni","Asia"],
  ["2330.TW","TSMC (Taiwan)","Azioni","Asia"],["BABA","Alibaba (ADR)","Azioni","Asia"],
  ["9988.HK","Alibaba (Hong Kong)","Azioni","Asia"],["0700.HK","Tencent","Azioni","Asia"],
  ["1299.HK","AIA Group","Azioni","Asia"],["INFY","Infosys (ADR)","Azioni","Asia"],
  ["RELIANCE.NS","Reliance Industries","Azioni","Asia"],["HDFCBANK.NS","HDFC Bank","Azioni","Asia"],
  ["BHP.AX","BHP Group","Azioni","Asia"],["CBA.AX","Commonwealth Bank","Azioni","Asia"],
  // --- Americhe (non USA) ---
  ["SHOP.TO","Shopify","Azioni","Americhe"],["RY.TO","Royal Bank of Canada","Azioni","Americhe"],
  ["TD.TO","TD Bank","Azioni","Americhe"],["ENB.TO","Enbridge","Azioni","Americhe"],
  ["VALE","Vale","Azioni","Americhe"],["PBR","Petrobras","Azioni","Americhe"],
  ["MELI","MercadoLibre","Azioni","Americhe"],["NU","Nu Holdings","Azioni","Americhe"],
  // --- Asia: altri paesi ---
  ["9983.T","Fast Retailing","Azioni","Asia"],["8035.T","Tokyo Electron","Azioni","Asia"],
  ["8306.T","Mitsubishi UFJ","Azioni","Asia"],["035420.KS","Naver","Azioni","Asia"],
  ["051910.KS","LG Chem","Azioni","Asia"],["2317.TW","Hon Hai (Foxconn)","Azioni","Asia"],
  ["2454.TW","MediaTek","Azioni","Asia"],["3690.HK","Meituan","Azioni","Asia"],
  ["1810.HK","Xiaomi","Azioni","Asia"],["0939.HK","China Construction Bank","Azioni","Asia"],
  ["TCS.NS","Tata Consultancy","Azioni","Asia"],["ICICIBANK.NS","ICICI Bank","Azioni","Asia"],
  ["D05.SI","DBS Group","Azioni","Asia"],["O39.SI","OCBC Singapore","Azioni","Asia"],
  ["BBCA.JK","Bank Central Asia","Azioni","Asia"],["PTT.BK","PTT Thailandia","Azioni","Asia"],
  ["MAYBANK.KL","Maybank Malaysia","Azioni","Asia"],["SM.PM","SM Investments","Azioni","Asia"],
  ["VNM.VN","Vinamilk Vietnam","Azioni","Asia"],["2222.SR","Saudi Aramco","Azioni","Asia"],
  ["1120.SR","Al Rajhi Bank","Azioni","Asia"],["POLI.TA","Bank Leumi","Azioni","Asia"],
  // --- Africa ---
  ["NPN.JO","Naspers","Azioni","Africa"],["FSR.JO","FirstRand","Azioni","Africa"],
  ["SBK.JO","Standard Bank","Azioni","Africa"],["COMI.CA","Commercial Intl Bank Egitto","Azioni","Africa"],
  ["ETIT.LG","Ecobank","Azioni","Africa"],["IAM.PA","Maroc Telecom","Azioni","Africa"]
];
const ETFS = [
  ["SPY","S&P 500 ETF","ETF","USA"],["QQQ","Nasdaq 100 ETF","ETF","USA"],["IWM","Russell 2000 ETF","ETF","USA"],
  ["DIA","Dow Jones ETF","ETF","USA"],["VTI","Total US Market ETF","ETF","USA"],
  ["EEM","Mercati emergenti ETF","ETF","Globale"],["URTH","MSCI World ETF","ETF","Globale"],
  ["VGK","Europa ETF","ETF","Europa"],["EWJ","Giappone ETF","ETF","Asia"],["FXI","Cina large cap ETF","ETF","Asia"],
  ["INDA","India ETF","ETF","Asia"],["EWZ","Brasile ETF","ETF","Americhe"],
  ["GLD","Oro ETF","ETF","Globale"],["SLV","Argento ETF","ETF","Globale"],
  ["USO","Petrolio ETF","ETF","Globale"],["TLT","Treasury 20+ anni ETF","ETF","USA"],
  ["IBIT","Bitcoin ETF (spot)","ETF","Globale"],["ARKK","ARK Innovation ETF","ETF","USA"]
];
const MACRO = [
  // --- Indici globali ---
  ["^GSPC","S&P 500","Indici","USA"],["^IXIC","Nasdaq Composite","Indici","USA"],["^DJI","Dow Jones","Indici","USA"],
  ["^RUT","Russell 2000","Indici","USA"],["^VIX","Indice VIX","Indici","USA"],["^TNX","Treasury 10 anni","Indici","USA"],
  ["^FTSE","FTSE 100","Indici","Europa"],["^GDAXI","DAX","Indici","Europa"],["^FCHI","CAC 40","Indici","Europa"],
  ["^STOXX50E","Euro Stoxx 50","Indici","Europa"],["FTSEMIB.MI","FTSE MIB","Indici","Europa"],
  ["^IBEX","IBEX 35","Indici","Europa"],["^SSMI","SMI svizzero","Indici","Europa"],
  ["^N225","Nikkei 225","Indici","Asia"],["^HSI","Hang Seng","Indici","Asia"],
  ["000001.SS","Shanghai Composite","Indici","Asia"],["^KS11","KOSPI","Indici","Asia"],
  ["^BSESN","BSE Sensex","Indici","Asia"],["^AXJO","ASX 200","Indici","Asia"],
  ["^NSEI","Nifty 50","Indici","Asia"],["^TWII","Taiwan Weighted","Indici","Asia"],
  ["^GSPTSE","TSX Composite","Indici","Americhe"],["^BVSP","Bovespa","Indici","Americhe"],
  ["^MXX","IPC Messico","Indici","Americhe"],["^MERV","Merval Argentina","Indici","Americhe"],
  ["^IPSA","IPSA Cile","Indici","Americhe"],["^COLCAP","COLCAP Colombia","Indici","Americhe"],
  // --- altri listini europei ---
  ["^AEX","AEX Amsterdam","Indici","Europa"],["^OMX","OMX Stoccolma","Indici","Europa"],
  ["^OSEAX","Oslo Bors","Indici","Europa"],["^OMXC25","OMX Copenaghen","Indici","Europa"],
  ["^BFX","BEL 20 Bruxelles","Indici","Europa"],["PSI20.LS","PSI 20 Lisbona","Indici","Europa"],
  ["^ATX","ATX Vienna","Indici","Europa"],["WIG20.WA","WIG20 Varsavia","Indici","Europa"],
  ["^PX","PX Praga","Indici","Europa"],["^BUX","BUX Budapest","Indici","Europa"],
  ["IMOEX.ME","MOEX Russia","Indici","Europa"],["XU100.IS","BIST 100 Istanbul","Indici","Europa"],
  ["^ISEQ","ISEQ Irlanda","Indici","Europa"],
  // --- altri listini asiatici ---
  ["^STI","Straits Times Singapore","Indici","Asia"],["^KLSE","FTSE Malaysia","Indici","Asia"],
  ["^JKSE","Jakarta Composite","Indici","Asia"],["^SET.BK","SET Thailandia","Indici","Asia"],
  ["^PSEI","PSEi Filippine","Indici","Asia"],["^VNINDEX","VN-Index Vietnam","Indici","Asia"],
  ["^TASI.SR","Tadawul Arabia Saudita","Indici","Asia"],
  ["^TA125.TA","TA-125 Tel Aviv","Indici","Asia"],["^DFMGI","DFM Dubai","Indici","Asia"],
  ["^QSI","QE Qatar","Indici","Asia"],["^KSE100","KSE-100 Pakistan","Indici","Asia"],
  ["^CSE","CSE Colombo","Indici","Asia"],["^MSE","MSE Mongolia","Indici","Asia"],
  // --- Africa ---
  ["^JN0U.JO","JSE Top 40 Sudafrica","Indici","Africa"],["^EGX30","EGX 30 Egitto","Indici","Africa"],
  ["^NSE20.KE","NSE 20 Kenya","Indici","Africa"],["^NGSEINDX","NGX Nigeria","Indici","Africa"],
  ["^MASI","MASI Marocco","Indici","Africa"],
  // --- Materie prime ---
  ["GC=F","Oro (future)","Materie prime","Globale"],["SI=F","Argento (future)","Materie prime","Globale"],
  ["PL=F","Platino","Materie prime","Globale"],["PA=F","Palladio","Materie prime","Globale"],
  ["HG=F","Rame","Materie prime","Globale"],["CL=F","Petrolio WTI","Materie prime","Globale"],
  ["BZ=F","Petrolio Brent","Materie prime","Globale"],["NG=F","Gas naturale","Materie prime","Globale"],
  ["ZW=F","Grano","Materie prime","Globale"],["ZC=F","Mais","Materie prime","Globale"],
  ["ZS=F","Soia","Materie prime","Globale"],["KC=F","Caff\\u00e8","Materie prime","Globale"],
  ["SB=F","Zucchero","Materie prime","Globale"],["CT=F","Cotone","Materie prime","Globale"],
  ["LE=F","Bovino vivo","Materie prime","Globale"],
  // --- Valute ---
  ["EURUSD=X","Euro / Dollaro","Valute","Globale"],["GBPUSD=X","Sterlina / Dollaro","Valute","Globale"],
  ["JPY=X","Dollaro / Yen","Valute","Globale"],["CHF=X","Dollaro / Franco","Valute","Globale"],
  ["AUDUSD=X","Dollaro australiano","Valute","Globale"],["USDCAD=X","Dollaro / Canadese","Valute","Globale"],
  ["NZDUSD=X","Dollaro neozelandese","Valute","Globale"],["EURGBP=X","Euro / Sterlina","Valute","Globale"],
  ["EURJPY=X","Euro / Yen","Valute","Globale"],["EURCHF=X","Euro / Franco","Valute","Globale"],
  ["CNY=X","Dollaro / Yuan","Valute","Asia"],["USDINR=X","Dollaro / Rupia","Valute","Asia"],
  ["USDKRW=X","Dollaro / Won","Valute","Asia"],["USDSGD=X","Dollaro / Singapore","Valute","Asia"],
  ["USDHKD=X","Dollaro / Hong Kong","Valute","Asia"],["USDBRL=X","Dollaro / Real","Valute","Americhe"],
  ["USDMXN=X","Dollaro / Peso messicano","Valute","Americhe"],["USDZAR=X","Dollaro / Rand","Valute","Globale"],
  ["USDTRY=X","Dollaro / Lira turca","Valute","Globale"],["USDSEK=X","Dollaro / Corona svedese","Valute","Europa"],
  ["USDNOK=X","Dollaro / Corona norvegese","Valute","Europa"],["USDPLN=X","Dollaro / Zloty","Valute","Europa"]
];
const CRYPTO = [
  ["bitcoin","BTC","Bitcoin"],["ethereum","ETH","Ethereum"],["binancecoin","BNB","BNB"],
  ["solana","SOL","Solana"],["ripple","XRP","XRP"],["cardano","ADA","Cardano"],
  ["dogecoin","DOGE","Dogecoin"],["tron","TRX","TRON"],["avalanche-2","AVAX","Avalanche"],
  ["chainlink","LINK","Chainlink"],["polkadot","DOT","Polkadot"],["litecoin","LTC","Litecoin"],
  ["bitcoin-cash","BCH","Bitcoin Cash"],["stellar","XLM","Stellar"],["toncoin","TON","Toncoin"],
  ["uniswap","UNI","Uniswap"],["near","NEAR","NEAR"],["aptos","APT","Aptos"],
  ["arbitrum","ARB","Arbitrum"],["optimism","OP","Optimism"],["shiba-inu","SHIB","Shiba Inu"],
  ["hedera-hashgraph","HBAR","Hedera"],["internet-computer","ICP","Internet Computer"],
  ["filecoin","FIL","Filecoin"],["cosmos","ATOM","Cosmos"],["algorand","ALGO","Algorand"],
  ["vechain","VET","VeChain"],["polygon-ecosystem-token","POL","Polygon"],["aave","AAVE","Aave"],
  ["maker","MKR","Maker"],["render-token","RENDER","Render"],["injective-protocol","INJ","Injective"],
  ["sui","SUI","Sui"],["sei-network","SEI","Sei"],["pepe","PEPE","Pepe"],
  ["dogwifcoin","WIF","dogwifhat"],["bonk","BONK","Bonk"],["the-graph","GRT","The Graph"],
  ["immutable-x","IMX","Immutable"],["lido-dao","LDO","Lido DAO"]
];

const DEFAULTS = { interval:300, threshold:68, notif:true, sound:false, digest:true, cycleNotif:true, report:true };

/* ============================================================
   STATO
   ============================================================ */
const S = {
  assets: [],
  bySym: {},
  cls: "all",
  reg: "all",
  q: "",
  starOnly: false,
  buyOnly: false,
  watch: new Set(),
  alerts: [],
  feed: [],
  settings: Object.assign({}, DEFAULTS),
  lastCycle: null,
  srcY: "\u2014", srcC: "\u2014",
  timer: null,
  countdown: 0,
  lastHour: null,
  openSym: null,
  positions: {},
  realized: [],
  lastReportDay: null,
  lastReport: null,
  sim: null,
  user: null
};

/* ============================================================
   UTILIT\xC0
   ============================================================ */
const $ = (id) => document.getElementById(id);
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const avg = (a) => a.reduce((x,y)=>x+y,0)/a.length;
function stdev(a){
  if(a.length<2) return 0;
  const m = avg(a);
  return Math.sqrt(a.reduce((s,v)=>s+(v-m)*(v-m),0)/(a.length-1));
}
function fmtPrice(v){
  if(v==null || !isFinite(v)) return "\u2014";
  const a = Math.abs(v);
  if(a >= 1000) return v.toLocaleString("it-IT",{maximumFractionDigits:0});
  if(a >= 100) return v.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:2});
  if(a >= 1) return v.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:3});
  if(a >= 0.01) return v.toLocaleString("it-IT",{minimumFractionDigits:4,maximumFractionDigits:4});
  return v.toLocaleString("it-IT",{minimumFractionDigits:6,maximumFractionDigits:6});
}
function fmtPct(v){
  if(v==null || !isFinite(v)) return "\u2014";
  const s = v>0?"+":"";
  return s + v.toLocaleString("it-IT",{minimumFractionDigits:2,maximumFractionDigits:2}) + "%";
}
function fmtBig(v){
  if(v==null || !isFinite(v)) return "\u2014";
  if(v>=1e12) return (v/1e12).toFixed(2)+" T";
  if(v>=1e9) return (v/1e9).toFixed(2)+" mld";
  if(v>=1e6) return (v/1e6).toFixed(1)+" mln";
  if(v>=1e3) return (v/1e3).toFixed(1)+" mila";
  return v.toFixed(0);
}
function timeIt(d){
  return d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
}
function dateIt(d){
  return d.toLocaleDateString("it-IT",{day:"2-digit",month:"short"}) + " " + d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
}
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

/* ============================================================
   INDICATORI
   ============================================================ */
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
function computeSignal(a){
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
      raw += 2; parts.push(["Prezzo sopra la media breve, che \xE8 sopra la lunga: trend rialzista ordinato", 2]);
    } else if(price > smaF){
      raw += 1; parts.push(["Prezzo sopra la media breve ma struttura non ancora allineata", 1]);
    } else if(price < smaF && smaF < smaS){
      raw -= 2; parts.push(["Prezzo sotto la media breve, che \xE8 sotto la lunga: trend discendente", -2]);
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

  // 5. volatilit\xE0
  const vol = realizedVol(series, tf);
  if(vol != null){
    if(vol > 60){ raw -= 1; parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: molto alta", -1]); }
    else if(vol > 35){ raw -= 0.5; parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: sopra la norma", -0.5]); }
    else { parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: contenuta", 0]); }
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

/* ============================================================
   FETCH
   ============================================================ */
function jinaExtract(txt){
  const i = txt.indexOf("Markdown Content:");
  let body = i >= 0 ? txt.slice(i + 17) : txt;
  const j = body.indexOf("{");
  if(j < 0) throw new Error("payload non riconosciuto");
  return JSON.parse(body.slice(j));
}

async function fetchYahoo(symbols, range){
  const target = "https://query1.finance.yahoo.com/v7/finance/spark?symbols=" +
    symbols.map(encodeURIComponent).join(",") + "&range=" + range + "&interval=1d";
  const attempts = [
    () => fetch("https://r.jina.ai/" + target, {cache:"no-store"}).then(r => {
      if(!r.ok) throw new Error("jina " + r.status);
      return r.text();
    }).then(jinaExtract),
    () => fetch("https://api.allorigins.win/raw?url=" + encodeURIComponent(target), {cache:"no-store"}).then(r => {
      if(!r.ok) throw new Error("allorigins " + r.status);
      return r.json();
    }),
    () => fetch("https://corsproxy.io/?url=" + encodeURIComponent(target), {cache:"no-store"}).then(r => {
      if(!r.ok) throw new Error("corsproxy " + r.status);
      return r.json();
    })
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

async function fetchCrypto(){
  const ids = CRYPTO.map(c => c[0]).join(",");
  const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=" + ids +
    "&order=market_cap_desc&sparkline=true&price_change_percentage=24h,7d";
  const r = await fetch(url, {cache:"no-store"});
  if(!r.ok) throw new Error("coingecko " + r.status);
  return r.json();
}

/* ============================================================
   COSTRUZIONE ASSET
   ============================================================ */
function buildFromYahoo(results, metaMap){
  const out = [];
  for(const item of results){
    const resp = item.response && item.response[0];
    if(!resp || !resp.meta) continue;
    const m = resp.meta;
    const closes = (resp.indicators && resp.indicators.quote && resp.indicators.quote[0] && resp.indicators.quote[0].close) || [];
    const series = closes.filter(v => v != null && isFinite(v));
    if(!series.length) continue;
    const info = metaMap[item.symbol] || [item.symbol, item.symbol, "Azioni", "Globale"];
    const price = m.regularMarketPrice != null ? m.regularMarketPrice : series[series.length-1];
    const chg24 = m.regularMarketChangePercent != null ? m.regularMarketChangePercent : null;
    let chg7 = null;
    if(series.length >= 8){
      const base = series[series.length-8];
      if(base) chg7 = (price/base - 1) * 100;
    }
    out.push({
      sym: info[1], ysym: item.symbol, name: info[1] + " \xB7 " + info[2],
      label: info[1], cls: info[2], region: info[3] || "Globale",
      price, chg24, chg7,
      series, tf: "1d",
      high52: m.fiftyTwoWeekHigh || null,
      low52: m.fiftyTwoWeekLow || null,
      volume: m.regularMarketVolume || null,
      longName: m.longName || m.shortName || info[1],
      src: "Yahoo Finance"
    });
  }
  return out;
}

function buildFromCrypto(list){
  const out = [];
  for(const c of list){
    const spark = (c.sparkline_in_7d && c.sparkline_in_7d.price) || [];
    const series = spark.filter(v => v != null && isFinite(v));
    if(!series.length) continue;
    const meta = CRYPTO.find(x => x[0] === c.id);
    const sym = meta ? meta[1] : (c.symbol || "").toUpperCase();
    out.push({
      sym, ysym: c.id, name: sym + " \xB7 " + (c.name || sym),
      label: sym, cls: "Crypto", region: "Globale",
      price: c.current_price,
      chg24: c.price_change_percentage_24h_in_currency != null ? c.price_change_percentage_24h_in_currency : c.price_change_percentage_24h,
      chg7: c.price_change_percentage_7d_in_currency != null ? c.price_change_percentage_7d_in_currency : null,
      series, tf: "1h",
      high52: c.ath || null,
      low52: c.atl || null,
      volume: c.total_volume || null,
      mcap: c.market_cap || null,
      longName: c.name || sym,
      src: "CoinGecko"
    });
  }
  return out;
}

/* ============================================================
   CICLO DI AGGIORNAMENTO
   ============================================================ */
let busy = false;

async function refresh(manual){
  if(busy) return;
  busy = true;
  const dot = $("dot"), st = $("statusTxt");
  dot.className = "dot warn pulse";
  st.textContent = "Aggiornamento\u2026";
  $("refreshLbl").textContent = "\u2026";

  const metaMap = {};
  EQUITIES.concat(ETFS, MACRO).forEach(x => { metaMap[x[0]] = x; });

  // Yahoo accetta al massimo 20 simboli per richiesta: si spezza in blocchi da 18
  const CHUNK = 18;
  function chunks(arr){
    const out = [];
    for(let i=0;i<arr.length;i+=CHUNK) out.push(arr.slice(i, i+CHUNK));
    return out;
  }
  const yahooGroups = [
    ...chunks(EQUITIES.map(x => x[0])),
    ...chunks(ETFS.map(x => x[0])),
    ...chunks(MACRO.map(x => x[0]))
  ];

  const tasks = yahooGroups.map(g => () => fetchYahoo(g, "3mo"));
  tasks.push(() => fetchCrypto());

  // limite di concorrenza: i proxy gratuiti non reggono 14 richieste in parallelo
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
    await Promise.all(Array.from({length: Math.min(limit, fns.length)}, worker));
    return res;
  }

  const settled = await pool(tasks, 4);

  // secondo passaggio: i proxy gratuiti rispondono a intermittenza, si ritenta una volta
  const failed = [];
  settled.forEach((r, i) => { if(r.status !== "fulfilled") failed.push(i); });
  if(failed.length){
    await new Promise(res => setTimeout(res, 1200));
    const retry = await pool(failed.map(i => tasks[i]), 2);
    retry.forEach((r, k) => { if(r.status === "fulfilled") settled[failed[k]] = r; });
  }

  let assets = [];
  let okY = 0, totY = yahooGroups.length, okC = 0;

  settled.forEach((r, i) => {
    if(i < totY){
      if(r.status === "fulfilled"){ assets = assets.concat(buildFromYahoo(r.value, metaMap)); okY++; }
    } else {
      if(r.status === "fulfilled"){ assets = assets.concat(buildFromCrypto(r.value)); okC++; }
    }
  });

  S.srcY = okY === totY ? "OK" : (okY > 0 ? "Parziale " + okY + "/" + totY : "Errore");
  S.srcC = okC ? "OK" : "Errore";

  if(assets.length){
    // dedupe per simbolo
    const seen = new Set();
    assets = assets.filter(a => { if(seen.has(a.sym)) return false; seen.add(a.sym); return true; });
    assets.forEach(a => { a.sig = computeSignal(a); });
    assets.sort((x,y) => y.sig.score - x.sig.score);
    S.assets = assets;
    S.bySym = {};
    assets.forEach(a => { S.bySym[a.sym] = a; });
    S.lastCycle = new Date();
    checkAlerts();
    updatePortfolio();
    simCycle(false);
    maybeDigest();
    maybeDailyReport();
    renderSignals();
    renderReport();
    if(S.settings.cycleNotif) cycleNotification();
  }

  const allOk = okY === totY && okC === 1;
  dot.className = "dot " + (allOk ? "" : (assets.length ? "warn" : "err")) + (allOk ? " pulse" : "");
  st.textContent = allOk ? "Live" : (assets.length ? "Dati parziali" : "Offline");
  $("refreshLbl").textContent = "Aggiorna";

  render();
  busy = false;
  S.countdown = S.settings.interval;
  if(manual) toast("Aggiornamento completato", assets.length + " strumenti \xB7 " + timeIt(new Date()), "info");
}

/* ============================================================
   AVVISI
   ============================================================ */
function pushFeed(kind, title, meta){
  S.feed.unshift({ kind, title, meta, t: Date.now() });
  if(S.feed.length > 120) S.feed.length = 120;
  try{ localStorage.setItem("mr_feed", JSON.stringify(S.feed.slice(0,60))); }catch(e){}
}

function checkAlerts(){
  const th = S.settings.threshold;
  for(const a of S.assets){
    const prev = S.prevStates ? S.prevStates[a.sym] : null;
    const now = a.sig.state;
    if(prev && prev !== now && now === "buy" && a.sig.score >= th){
      const msg = a.sym + " passa a Ingresso \xB7 score " + a.sig.score;
      pushFeed("buy", "<b>" + esc(a.sym) + "</b> passa a <b>Ingresso</b> con score " + a.sig.score, a.name + " \xB7 " + fmtPrice(a.price));
      notify("Segnale di ingresso: " + a.sym, msg + " \u2014 " + fmtPrice(a.price));
      toast("Segnale di ingresso", a.sym + " \xB7 score " + a.sig.score, "buy");
    }
    if(prev && prev !== now && prev === "buy" && now !== "buy"){
      pushFeed("watch", "<b>" + esc(a.sym) + "</b> esce dalla zona di ingresso", "ora " + (now === "watch" ? "Osserva" : "Attendi") + " \xB7 score " + a.sig.score);
    }
  }
  // soglie personalizzate
  for(const al of S.alerts){
    const a = S.bySym[al.sym];
    if(!a || a.price == null) continue;
    const hit = al.dir === "above" ? a.price >= al.price : a.price <= al.price;
    if(hit && !al.fired){
      al.fired = true;
      pushFeed("info", "<b>" + esc(al.sym) + "</b> ha toccato " + fmtPrice(al.price), "prezzo attuale " + fmtPrice(a.price) + " \xB7 soglia " + (al.dir === "above" ? "sopra" : "sotto"));
      notify("Soglia raggiunta: " + al.sym, fmtPrice(a.price) + " (" + (al.dir === "above" ? "sopra" : "sotto") + " " + fmtPrice(al.price) + ")");
      toast("Soglia raggiunta", al.sym + " a " + fmtPrice(a.price), "info");
    }
  }
  saveAlerts();
  S.prevStates = {};
  S.assets.forEach(a => { S.prevStates[a.sym] = a.sig.state; });
}

function maybeDigest(){
  if(!S.settings.digest) return;
  const h = new Date().getHours();
  if(S.lastHour === h) return;
  S.lastHour = h;
  const buys = S.assets.filter(a => a.sig.state === "buy");
  const up = S.assets.filter(a => (a.chg24 || 0) > 0).length;
  pushFeed("info", "Digest orario \xB7 " + buys.length + " segnali di ingresso su " + S.assets.length + " strumenti",
    up + " in rialzo nelle 24 h \xB7 " + timeIt(new Date()));
}

function notify(title, body){
  if(!S.settings.notif) return;
  if(!("Notification" in window) || Notification.permission !== "granted") return;
  try{ new Notification(title, { body, tag: "market-radar", silent: !S.settings.sound }); }catch(e){}
}

let audioCtx = null;
function beep(){
  if(!S.settings.sound) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.09, audioCtx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.28);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 0.3);
  }catch(e){}
}

function toast(title, body, kind){
  const el = document.createElement("div");
  el.className = "toast " + (kind || "");
  el.innerHTML = "<b>" + esc(title) + "</b><span>" + esc(body) + "</span>";
  $("toasts").appendChild(el);
  beep();
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; }, 4200);
  setTimeout(() => el.remove(), 4600);
}

/* ============================================================
   NOTIFICA DI CICLO \u2014 dove investire adesso
   ============================================================ */
const CLS_ORDER = ["Crypto","Azioni","ETF","Indici","Materie prime","Valute"];

function buySignals(){
  const th = S.settings.threshold;
  return S.assets.filter(a => a.sig.state === "buy" && a.sig.score >= th)
    .sort((x,y) => y.sig.score - x.sig.score);
}

function cycleNotification(){
  if(!S.assets.length) return;
  const buys = buySignals();
  const stamp = timeIt(new Date());

  if(!buys.length){
    pushFeed("info", "Ciclo " + stamp + " \\u00b7 nessun segnale di ingresso",
      "Nessuno dei " + S.assets.length + " strumenti supera la soglia " + S.settings.threshold);
    notify("Market Radar \\u00b7 " + stamp, "Nessun segnale di ingresso su " + S.assets.length + " strumenti (soglia " + S.settings.threshold + ").");
    return;
  }

  // raggruppa per classe, nell'ordine richiesto
  const groups = {};
  buys.forEach(a => { (groups[a.cls] = groups[a.cls] || []).push(a); });
  const label = a => (a.longName || a.name || a.sym) + " (" + a.sym + ") " + a.sig.score;
  const lines = [];
  CLS_ORDER.forEach(c => {
    if(!groups[c]) return;
    lines.push(c + ": " + groups[c].map(label).join(", "));
  });
  Object.keys(groups).forEach(c => {
    if(CLS_ORDER.indexOf(c) >= 0) return;
    lines.push(c + ": " + groups[c].map(label).join(", "));
  });

  const title = "Dove investire \\u00b7 " + buys.length + (buys.length === 1 ? " segnale" : " segnali") + " \\u00b7 " + stamp;
  const body = lines.join(" \\u2022 ");

  pushFeed("buy", "<b>" + esc(title) + "</b>", body);
  notify(title, body);
  toast("Dove investire \\u00b7 " + stamp, buys.map(a => (a.longName || a.sym) + " " + a.sig.score).join(" \\u00b7 "), "buy");
}

function renderSignals(){
  const el = $("sigBody");
  if(!el) return;
  const buys = buySignals();
  $("sigCount").textContent = buys.length + (buys.length === 1 ? " strumento" : " strumenti");
  if(!S.assets.length){
    el.innerHTML = '<div class="empty" style="padding:20px 0">In attesa del primo ciclo\\u2026</div>';
    return;
  }
  if(!buys.length){
    el.innerHTML = '<div class="empty" style="padding:20px 0">Nessuno strumento in segnale di ingresso con la soglia attuale (' + S.settings.threshold + '). Il prossimo ciclo ricontrolla tutti i ' + S.assets.length + ' mercati.</div>';
    return;
  }
  el.innerHTML = buys.map(a =>
    '<div class="sig-row" data-sig="' + esc(a.sym) + '" style="cursor:pointer">' +
      '<span class="s">' + esc(a.sym) + '</span>' +
      '<span class="n">' + esc(a.longName) + '</span>' +
      '<span class="c">' + esc(a.cls) + '</span>' +
      '<span class="sc">' + a.sig.score + '</span>' +
    '</div>'
  ).join("");
  el.querySelectorAll("[data-sig]").forEach(r => {
    r.addEventListener("click", () => openDrawer(r.dataset.sig));
  });
}

/* ============================================================
   PORTAFOGLIO VIRTUALE E RESOCONTO GIORNALIERO
   ============================================================ */
const NOTIONAL = 1000;   // unit\xE0 virtuali per posizione
const MAX_OPEN = 15;

function dayKey(d){
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}

function updatePortfolio(){
  const th = S.settings.threshold;
  const now = Date.now();

  // apertura: strumenti in ingresso senza posizione aperta
  const buys = S.assets.filter(a => a.sig.state === "buy" && a.sig.score >= th && a.price > 0);
  for(const a of buys){
    if(S.positions[a.sym]) continue;
    if(Object.keys(S.positions).length >= MAX_OPEN) break;
    S.positions[a.sym] = {
      sym: a.sym, name: a.longName, cls: a.cls,
      entry: a.price, qty: NOTIONAL / a.price,
      openT: now, score: a.sig.score, peak: a.price
    };
  }

  // chiusura: posizioni il cui strumento non \xE8 pi\xF9 in ingresso
  for(const sym of Object.keys(S.positions)){
    const p = S.positions[sym];
    const a = S.bySym[sym];
    if(!a || a.price == null) continue;
    if(a.price > p.peak) p.peak = a.price;
    const stillBuy = a.sig.state === "buy" && a.sig.score >= th;
    if(!stillBuy){
      const pnl = (a.price - p.entry) * p.qty;
      S.realized.push({
        sym, name: p.name, cls: p.cls,
        entry: p.entry, exit: a.price, qty: p.qty,
        pnl, pct: (a.price/p.entry - 1) * 100,
        openT: p.openT, closeT: now
      });
      delete S.positions[sym];
    }
  }
  if(S.realized.length > 500) S.realized = S.realized.slice(-500);
  savePortfolio();
}

function portfolioTotals(){
  let unreal = 0, openVal = 0, openCost = 0;
  for(const sym of Object.keys(S.positions)){
    const p = S.positions[sym];
    const a = S.bySym[sym];
    const px = a && a.price != null ? a.price : p.entry;
    unreal += (px - p.entry) * p.qty;
    openVal += px * p.qty;
    openCost += p.entry * p.qty;
  }
  const realizedAll = S.realized.reduce((s,t) => s + t.pnl, 0);
  return { unreal, openVal, openCost, realizedAll, openCount: Object.keys(S.positions).length };
}

function buildReport(dayStr){
  const trades = S.realized.filter(t => dayKey(new Date(t.closeT)) === dayStr);
  const realized = trades.reduce((s,t) => s + t.pnl, 0);
  const wins = trades.filter(t => t.pnl > 0);
  const losses = trades.filter(t => t.pnl < 0);
  const tot = portfolioTotals();
  const byCls = {};
  trades.forEach(t => {
    byCls[t.cls] = byCls[t.cls] || { pnl: 0, n: 0 };
    byCls[t.cls].pnl += t.pnl;
    byCls[t.cls].n++;
  });
  const best = trades.slice().sort((a,b) => b.pnl - a.pnl)[0] || null;
  const worst = trades.slice().sort((a,b) => a.pnl - b.pnl)[0] || null;
  return {
    day: dayStr, trades, realized, unreal: tot.unreal,
    total: realized + tot.unreal,
    wins: wins.length, losses: losses.length,
    winRate: trades.length ? Math.round(wins.length / trades.length * 100) : null,
    byCls, best, worst, openCount: tot.openCount,
    openVal: tot.openVal, openCost: tot.openCost,
    sim: simDaySnapshot(dayStr),
    generatedAt: Date.now()
  };
}

/* Fotografia della simulazione per il giorno richiesto: cosa ha comprato e
   venduto, quanto ha guadagnato o perso, e cosa resta aperto adesso. */
function simDaySnapshot(dayStr){
  simInit();
  const t = simTotals();
  const closed = S.sim.closed.filter(c => dayKey(new Date(c.closeT)) === dayStr);
  const realized = closed.reduce((s,c) => s + c.pnl, 0);
  const wins = closed.filter(c => c.pnl > 0).length;
  const losses = closed.filter(c => c.pnl < 0).length;
  const byCls = {};
  closed.forEach(c => {
    byCls[c.cls] = byCls[c.cls] || { pnl: 0, n: 0 };
    byCls[c.cls].pnl += c.pnl;
    byCls[c.cls].n++;
  });
  const best = closed.slice().sort((a,b) => b.pnl - a.pnl)[0] || null;
  const worst = closed.slice().sort((a,b) => a.pnl - b.pnl)[0] || null;
  const open = Object.keys(S.sim.positions).map(sym => {
    const p = S.sim.positions[sym];
    const a = S.bySym[sym];
    const px = a && a.price != null ? a.price : p.entry;
    return { sym, name: p.name, cls: p.cls, entry: p.entry, price: px,
             pnl: (px - p.entry) * p.qty, pct: (px / p.entry - 1) * 100 };
  }).sort((x,y) => y.pnl - x.pnl);
  return {
    equity: t.equity, cash: t.cash, pnl: t.pnl, pct: t.pct,
    realized, unreal: t.unreal, closed, wins, losses,
    winRate: closed.length ? Math.round(wins / closed.length * 100) : null,
    byCls, best, worst, open, openCount: t.openCount, cycles: S.sim.cycles
  };
}

function maybeDailyReport(){
  if(!S.settings.report) return;
  const today = dayKey(new Date());
  if(S.lastReportDay === today) return;
  if(S.lastReportDay === null){
    S.lastReportDay = today;
    savePortfolio();
    return;
  }
  // il giorno \xE8 cambiato: chiudi il resoconto del giorno precedente
  const rep = buildReport(S.lastReportDay);
  S.lastReport = rep;
  S.lastReportDay = today;
  savePortfolio();
  renderReport();
  const sign = rep.total >= 0 ? "+" : "";
  pushFeed(rep.total >= 0 ? "buy" : "risk",
    "<b>Resoconto giornaliero \\u00b7 " + rep.day + "</b>",
    sign + rep.total.toFixed(2) + " unit\xE0 \\u00b7 " + rep.trades.length + " operazioni chiuse \\u00b7 " + rep.openCount + " posizioni aperte");
  const simTxt = rep.sim
    ? " \\u00b7 simulazione " + (rep.sim.pnl >= 0 ? "+" : "") + rep.sim.pnl.toFixed(2) + " (" + rep.sim.closed.length + " chiuse oggi)"
    : "";
  notify("Resoconto giornaliero \\u00b7 " + rep.day,
    "Risultato " + sign + rep.total.toFixed(2) + " unit\xE0 (realizzato " + (rep.realized>=0?"+":"") + rep.realized.toFixed(2) + ", aperto " + (rep.unreal>=0?"+":"") + rep.unreal.toFixed(2) + ")" + simTxt);
  toast("Resoconto giornaliero", rep.day + " \\u00b7 " + sign + rep.total.toFixed(2) + " unit\xE0", rep.total >= 0 ? "buy" : "risk");
}

function renderReport(){
  const el = $("repBody");
  if(!el) return;
  const rep = S.lastReport;
  if(!rep){
    $("repDate").textContent = "\\u2014";
    el.innerHTML = '<div class="empty" style="padding:20px 0">Il primo resoconto arriva a mezzanotte, oppure generalo ora dal pulsante qui sotto.</div>' +
      '<button class="btn" id="repNow" style="margin-top:10px;width:100%;justify-content:center">Genera resoconto ora</button>';
    bindRepNow();
    return;
  }
  $("repDate").textContent = rep.day;
  const sign = v => (v >= 0 ? "+" : "") + v.toFixed(2);
  const col = v => v >= 0 ? "var(--up)" : "var(--down)";
  const clsRows = Object.keys(rep.byCls).map(c =>
    '<div class="rep-line"><span class="l">' + esc(c) + ' \\u00b7 ' + rep.byCls[c].n + ' op.</span>' +
    '<span class="r" style="color:' + col(rep.byCls[c].pnl) + '">' + sign(rep.byCls[c].pnl) + '</span></div>'
  ).join("");

  // --- sezione simulazione di investimento ---
  const sim = rep.sim;
  let simHtml = "";
  if(sim){
    const clsSim = Object.keys(sim.byCls).map(c =>
      '<div class="rep-line"><span class="l">' + esc(c) + ' \\u00b7 ' + sim.byCls[c].n + ' op.</span>' +
      '<span class="r" style="color:' + col(sim.byCls[c].pnl) + '">' + sign(sim.byCls[c].pnl) + '</span></div>'
    ).join("");
    const openRows = sim.open.map(o =>
      '<div class="rep-line"><span class="l">' + esc(o.sym) + ' \\u00b7 ' + esc(o.name) + '</span>' +
      '<span class="r" style="color:' + col(o.pnl) + '">' + sign(o.pnl) + ' (' + sign(o.pct) + '%)</span></div>'
    ).join("");
    simHtml =
      '<div class="rep-sec">Simulazione di investimento \\u00b7 cicli da 5 minuti</div>' +
      '<div class="rep-grid">' +
        '<div class="rep-cell"><div class="k">Capitale simulato</div><div class="v" style="color:' + col(sim.pnl) + '">' + sim.equity.toFixed(2) + '</div></div>' +
        '<div class="rep-cell"><div class="k">Risultato da inizio</div><div class="v" style="color:' + col(sim.pnl) + '">' + sign(sim.pnl) + ' \\u00b7 ' + sign(sim.pct) + '%</div></div>' +
        '<div class="rep-cell"><div class="k">Realizzato oggi</div><div class="v" style="color:' + col(sim.realized) + '">' + sign(sim.realized) + '</div></div>' +
        '<div class="rep-cell"><div class="k">Aperto adesso</div><div class="v" style="color:' + col(sim.unreal) + '">' + sign(sim.unreal) + '</div></div>' +
      '</div>' +
      '<div class="rep-line"><span class="l">Operazioni chiuse oggi</span><span class="r">' + sim.closed.length + ' \\u00b7 ' + sim.wins + ' vinte / ' + sim.losses + ' perse' + (sim.winRate != null ? ' \\u00b7 ' + sim.winRate + '%' : '') + '</span></div>' +
      '<div class="rep-line"><span class="l">Cicli eseguiti</span><span class="r">' + sim.cycles + '</span></div>' +
      (sim.best ? '<div class="rep-line"><span class="l">Migliore di oggi \\u00b7 ' + esc(sim.best.sym) + '</span><span class="r" style="color:var(--up)">' + sign(sim.best.pnl) + '</span></div>' : '') +
      (sim.worst ? '<div class="rep-line"><span class="l">Peggiore di oggi \\u00b7 ' + esc(sim.worst.sym) + '</span><span class="r" style="color:var(--down)">' + sign(sim.worst.pnl) + '</span></div>' : '') +
      (clsSim ? '<div class="rep-sec">Simulazione per classe</div>' + clsSim : '') +
      (openRows ? '<div class="rep-sec">Simulazione \\u00b7 posizioni aperte adesso (' + sim.openCount + ')</div>' + openRows
                : '<div class="rep-line"><span class="l">Simulazione \\u00b7 posizioni aperte</span><span class="r">nessuna</span></div>');
  }

  el.innerHTML =
    '<div class="rep-grid">' +
      '<div class="rep-cell"><div class="k">Risultato totale</div><div class="v" style="color:' + col(rep.total) + '">' + sign(rep.total) + '</div></div>' +
      '<div class="rep-cell"><div class="k">Operazioni chiuse</div><div class="v">' + rep.trades.length + '</div></div>' +
      '<div class="rep-cell"><div class="k">Realizzato</div><div class="v" style="color:' + col(rep.realized) + '">' + sign(rep.realized) + '</div></div>' +
      '<div class="rep-cell"><div class="k">Aperto (non realizzato)</div><div class="v" style="color:' + col(rep.unreal) + '">' + sign(rep.unreal) + '</div></div>' +
    '</div>' +
    '<div class="rep-line"><span class="l">Vincenti / perdenti</span><span class="r">' + rep.wins + ' / ' + rep.losses + (rep.winRate != null ? ' \\u00b7 ' + rep.winRate + '%' : '') + '</span></div>' +
    '<div class="rep-line"><span class="l">Portafoglio segnali \\u00b7 posizioni aperte</span><span class="r">' + rep.openCount + '</span></div>' +
    (rep.best ? '<div class="rep-line"><span class="l">Migliore \\u00b7 ' + esc(rep.best.sym) + '</span><span class="r" style="color:var(--up)">' + sign(rep.best.pnl) + '</span></div>' : '') +
    (rep.worst ? '<div class="rep-line"><span class="l">Peggiore \\u00b7 ' + esc(rep.worst.sym) + '</span><span class="r" style="color:var(--down)">' + sign(rep.worst.pnl) + '</span></div>' : '') +
    (clsRows ? '<div class="rep-sec">Portafoglio segnali per classe</div>' + clsRows : '') +
    simHtml +
    '<div class="rep-actions">' +
      '<button class="btn primary" id="repMail" style="flex:1;justify-content:center">Invia via email</button>' +
      '<button class="btn" id="repCopy" style="justify-content:center">Copia testo</button>' +
    '</div>' +
    '<div class="rep-note">Il pulsante apre il tuo programma di posta con il report gi\\u00e0 scritto e il destinatario <b>vettoricrypto@gmail.com</b> gi\\u00e0 compilato. Una pagina statica non pu\\u00f2 inviare email da sola: l\\u2019invio automatico a mezzanotte richiede un backend.</div>' +
    '<button class="btn" id="repNow" style="margin-top:10px;width:100%;justify-content:center">Rigenera resoconto di oggi</button>';
  bindRepNow();
  bindRepMail();
}

/* Testo in chiaro del report, usato sia per l'email sia per il copia-incolla. */
function reportText(rep){
  const sign = v => (v >= 0 ? "+" : "") + v.toFixed(2);
  const L = [];
  L.push("MARKET RADAR \\u2014 RESOCONTO GIORNALIERO");
  L.push("Giorno: " + rep.day);
  L.push("Generato: " + new Date(rep.generatedAt).toLocaleString("it-IT"));
  L.push("");
  L.push("== PORTAFOGLIO SEGNALI ==");
  L.push("Risultato totale: " + sign(rep.total) + " unita'");
  L.push("Realizzato: " + sign(rep.realized) + " | Aperto non realizzato: " + sign(rep.unreal));
  L.push("Operazioni chiuse: " + rep.trades.length + " (" + rep.wins + " vinte / " + rep.losses + " perse" + (rep.winRate != null ? ", " + rep.winRate + "%" : "") + ")");
  L.push("Posizioni ancora aperte: " + rep.openCount);
  if(rep.best)  L.push("Migliore: " + rep.best.sym + " " + sign(rep.best.pnl));
  if(rep.worst) L.push("Peggiore: " + rep.worst.sym + " " + sign(rep.worst.pnl));
  const cls = Object.keys(rep.byCls);
  if(cls.length){
    L.push("");
    L.push("Per classe:");
    cls.forEach(c => L.push("  " + c + ": " + sign(rep.byCls[c].pnl) + " su " + rep.byCls[c].n + " operazioni"));
  }
  const sim = rep.sim;
  if(sim){
    L.push("");
    L.push("== SIMULAZIONE DI INVESTIMENTO (cicli da 5 minuti) ==");
    L.push("Capitale simulato: " + sim.equity.toFixed(2) + " unita' (" + sign(sim.pnl) + " / " + sign(sim.pct) + "% da inizio)");
    L.push("Cassa disponibile: " + sim.cash.toFixed(2));
    L.push("Realizzato oggi: " + sign(sim.realized) + " | Aperto adesso: " + sign(sim.unreal));
    L.push("Operazioni chiuse oggi: " + sim.closed.length + " (" + sim.wins + " vinte / " + sim.losses + " perse" + (sim.winRate != null ? ", " + sim.winRate + "%" : "") + ")");
    L.push("Cicli eseguiti: " + sim.cycles);
    if(sim.best)  L.push("Migliore di oggi: " + sim.best.sym + " " + sign(sim.best.pnl));
    if(sim.worst) L.push("Peggiore di oggi: " + sim.worst.sym + " " + sign(sim.worst.pnl));
    if(sim.closed.length){
      L.push("");
      L.push("Operazioni chiuse oggi:");
      sim.closed.forEach(c => L.push("  " + c.sym + " (" + c.cls + "): " + c.entry.toFixed(2) + " -> " + c.exit.toFixed(2) + " = " + sign(c.pnl) + " (" + sign(c.pct) + "%)"));
    }
    const sc = Object.keys(sim.byCls);
    if(sc.length){
      L.push("");
      L.push("Simulazione per classe:");
      sc.forEach(c => L.push("  " + c + ": " + sign(sim.byCls[c].pnl) + " su " + sim.byCls[c].n + " operazioni"));
    }
    if(sim.open.length){
      L.push("");
      L.push("Posizioni aperte adesso (" + sim.openCount + "):");
      sim.open.forEach(o => L.push("  " + o.sym + " (" + o.cls + "): entrata " + o.entry.toFixed(2) + " -> " + o.price.toFixed(2) + " = " + sign(o.pnl) + " (" + sign(o.pct) + "%)"));
    }
  }
  L.push("");
  L.push("---");
  L.push("Market Radar \\u2014 simulazione didattica su dati storici. Non e' consulenza finanziaria,");
  L.push("non esegue ordini e non prevede il futuro. I risultati virtuali non garantiscono");
  L.push("alcun risultato reale.");
  return L.join("\\n");
}

function bindRepMail(){
  const m = $("repMail"), c = $("repCopy");
  if(m) m.addEventListener("click", () => {
    const rep = S.lastReport;
    if(!rep) return;
    const subject = "Market Radar \\u00b7 resoconto " + rep.day;
    const body = reportText(rep);
    window.location.href = "mailto:vettoricrypto@gmail.com?subject=" +
      encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    toast("Email preparata", "Si apre il tuo programma di posta con il report gi\\u00e0 scritto", "info");
  });
  if(c) c.addEventListener("click", async () => {
    const rep = S.lastReport;
    if(!rep) return;
    const txt = reportText(rep);
    try{
      await navigator.clipboard.writeText(txt);
      toast("Report copiato", "Incollalo in un'email o in un messaggio", "info");
    }catch(e){
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try{ ok = document.execCommand("copy"); }catch(_){ ok = false; }
      ta.remove();
      toast(ok ? "Report copiato" : "Copia non riuscita",
            ok ? "Incollalo dove vuoi" : "Seleziona il testo manualmente",
            ok ? "info" : "risk");
    }
  });
}

function bindRepNow(){
  const b = $("repNow");
  if(!b) return;
  b.addEventListener("click", () => {
    const rep = buildReport(dayKey(new Date()));
    S.lastReport = rep;
    savePortfolio();
    renderReport();
    toast("Resoconto generato", rep.day + " \\u00b7 " + (rep.total >= 0 ? "+" : "") + rep.total.toFixed(2) + " unit\xE0", rep.total >= 0 ? "buy" : "risk");
  });
}

/* ============================================================
   SIMULAZIONE DI INVESTIMENTO \u2014 CICLI DA 5 MINUTI
   ============================================================ */
const SIM_START   = 10000;   // capitale iniziale in unit\xE0 virtuali
const SIM_PER_POS = 1000;    // unit\xE0 investite per posizione
const SIM_MAX_OPEN= 10;      // posizioni contemporanee massime
const SIM_EVERY   = 5 * 60 * 1000;  // un ciclo ogni 5 minuti

function simInit(){
  if(!S.sim){
    S.sim = { cash: SIM_START, positions: {}, closed: [], curve: [], lastCycleT: null, lastOps: [], cycles: 0 };
  }
  if(!Array.isArray(S.sim.curve)) S.sim.curve = [];
  if(!Array.isArray(S.sim.closed)) S.sim.closed = [];
  if(!Array.isArray(S.sim.lastOps)) S.sim.lastOps = [];
  if(!S.sim.positions || typeof S.sim.positions !== "object") S.sim.positions = {};
}

function simTotals(){
  simInit();
  let openVal = 0, openCost = 0, unreal = 0;
  for(const sym of Object.keys(S.sim.positions)){
    const p = S.sim.positions[sym];
    const a = S.bySym[sym];
    const px = a && a.price != null ? a.price : p.entry;
    openVal  += px * p.qty;
    openCost += p.entry * p.qty;
    unreal   += (px - p.entry) * p.qty;
  }
  const realized = S.sim.closed.reduce((s,t) => s + t.pnl, 0);
  const equity = S.sim.cash + openVal;
  return {
    cash: S.sim.cash, openVal, openCost, unreal, realized, equity,
    openCount: Object.keys(S.sim.positions).length,
    pnl: equity - SIM_START,
    pct: (equity / SIM_START - 1) * 100
  };
}

function simCycle(force){
  simInit();
  if(!S.assets.length) return;
  const now = Date.now();
  if(!force && S.sim.lastCycleT && (now - S.sim.lastCycleT) < SIM_EVERY) return;

  const th = S.settings.threshold;
  const ops = [];

  // --- VENDITE: posizioni il cui strumento non \xE8 pi\xF9 in segnale di ingresso
  for(const sym of Object.keys(S.sim.positions)){
    const p = S.sim.positions[sym];
    const a = S.bySym[sym];
    if(!a || a.price == null) continue;
    const stillBuy = a.sig.state === "buy" && a.sig.score >= th;
    if(stillBuy) continue;
    const proceeds = a.price * p.qty;
    const pnl = proceeds - p.entry * p.qty;
    S.sim.cash += proceeds;
    S.sim.closed.push({
      sym, name: p.name, cls: p.cls, entry: p.entry, exit: a.price,
      qty: p.qty, pnl, pct: (a.price / p.entry - 1) * 100,
      openT: p.openT, closeT: now
    });
    ops.push({ side: "sell", sym, name: p.name, price: a.price, pnl, pct: (a.price / p.entry - 1) * 100 });
    delete S.sim.positions[sym];
  }
  if(S.sim.closed.length > 400) S.sim.closed = S.sim.closed.slice(-400);

  // --- ACQUISTI: strumenti in ingresso, dal punteggio pi\xF9 alto, entro il limite di cassa
  const buys = S.assets
    .filter(a => a.sig.state === "buy" && a.sig.score >= th && a.price > 0 && !S.sim.positions[a.sym])
    .sort((x,y) => y.sig.score - x.sig.score);

  for(const a of buys){
    if(Object.keys(S.sim.positions).length >= SIM_MAX_OPEN) break;
    const budget = Math.min(SIM_PER_POS, S.sim.cash);
    if(budget < 50) break;                       // cassa insufficiente
    const qty = budget / a.price;
    S.sim.cash -= budget;
    S.sim.positions[a.sym] = {
      sym: a.sym, name: a.longName, cls: a.cls,
      entry: a.price, qty, openT: now, score: a.sig.score
    };
    ops.push({ side: "buy", sym: a.sym, name: a.longName, price: a.price, pnl: null, pct: null });
  }

  // --- curva del capitale
  const t = simTotals();
  S.sim.curve.push({ t: now, equity: t.equity });
  if(S.sim.curve.length > 300) S.sim.curve = S.sim.curve.slice(-300);

  S.sim.lastOps = ops;
  S.sim.lastCycleT = now;
  S.sim.cycles++;
  saveSim();
  renderSim();

  // notifica del ciclo di simulazione
  if(ops.length){
    const b = ops.filter(o => o.side === "buy").length;
    const s = ops.filter(o => o.side === "sell").length;
    const parts = [];
    if(b) parts.push(b + (b === 1 ? " acquisto" : " acquisti"));
    if(s) parts.push(s + (s === 1 ? " vendita" : " vendite"));
    pushFeed("info", "<b>Simulazione \xB7 ciclo " + S.sim.cycles + "</b>",
      parts.join(" e ") + " \xB7 capitale " + t.equity.toFixed(0) + " unit\xE0 (" + (t.pnl >= 0 ? "+" : "") + t.pnl.toFixed(0) + ")");
  }
}

function renderSim(){
  simInit();
  const t = simTotals();
  const sign = v => (v >= 0 ? "+" : "") + v.toFixed(2);
  const col  = v => v >= 0 ? "var(--up)" : "var(--down)";

  const el = id => $(id);
  if(!el("simValue")) return;

  el("simStart").textContent = SIM_START.toLocaleString("it-IT");
  el("simValue").textContent = t.equity.toFixed(2);
  el("simValue").style.color = col(t.pnl);
  el("simDelta").textContent = sign(t.pnl) + " \xB7 " + sign(t.pct) + "%";
  el("simDelta").style.color = col(t.pnl);
  el("simSplit").textContent = sign(t.realized) + " / " + sign(t.unreal);
  el("simOpen").textContent = t.openCount;
  el("simOpenS").textContent = "su " + SIM_MAX_OPEN + " disponibili";
  el("simCycleLbl").textContent = S.sim.cycles
    ? S.sim.cycles + (S.sim.cycles === 1 ? " ciclo" : " cicli") + " \xB7 ogni 5 min"
    : "ogni 5 min";

  // ultimo ciclo
  const opsEl = el("simLastOps");
  if(!S.sim.lastOps.length){
    opsEl.innerHTML = '<div class="empty" style="padding:14px 0">' +
      (S.sim.cycles ? "Nessuna operazione: nessuno strumento ha cambiato stato in questo ciclo." : "In attesa del primo ciclo da 5 minuti\u2026") + '</div>';
  } else {
    opsEl.innerHTML = S.sim.lastOps.map(o =>
      '<div class="sim-op">' +
        '<span class="tag ' + (o.side === "buy" ? "b" : "s") + '">' + (o.side === "buy" ? "COMPRA" : "VENDI") + '</span>' +
        '<span class="nm"><b>' + esc(o.sym) + '</b> ' + esc(o.name) + '</span>' +
        '<span class="px">' + fmtPrice(o.price) + '</span>' +
        '<span class="pl" style="color:' + (o.pnl == null ? "var(--dim2)" : col(o.pnl)) + '">' +
          (o.pnl == null ? "\u2014" : sign(o.pnl)) + '</span>' +
      '</div>'
    ).join("");
  }

  // posizioni aperte
  const posEl = el("simPos");
  const syms = Object.keys(S.sim.positions);
  if(!syms.length){
    posEl.innerHTML = '<div class="empty" style="padding:14px 0">Nessuna posizione aperta.</div>';
  } else {
    posEl.innerHTML = syms.map(sym => {
      const p = S.sim.positions[sym];
      const a = S.bySym[sym];
      const px = a && a.price != null ? a.price : p.entry;
      const pnl = (px - p.entry) * p.qty;
      const pct = (px / p.entry - 1) * 100;
      return '<div class="sim-op">' +
        '<span class="tag b">APERTA</span>' +
        '<span class="nm"><b>' + esc(sym) + '</b> ' + esc(p.name) + '</span>' +
        '<span class="px">' + fmtPrice(p.entry) + ' \u2192 ' + fmtPrice(px) + '</span>' +
        '<span class="pl" style="color:' + col(pnl) + '">' + sign(pnl) + '</span>' +
      '</div>';
    }).join("");
  }

  // storico cicli (ultimi 8, pi\xF9 recenti in alto)
  const histEl = el("simHist");
  const cur = S.sim.curve.slice(-8).reverse();
  if(!cur.length){
    histEl.innerHTML = '<div class="empty" style="padding:12px 0">Lo storico si popola dopo il primo ciclo.</div>';
  } else {
    histEl.innerHTML =
      '<div class="sim-hrow h"><span class="t">Ora</span><span class="d">Ciclo</span><span class="n">Posizioni</span><span class="v">Capitale</span></div>' +
      cur.map((c, i) => {
        const prev = S.sim.curve[S.sim.curve.length - 1 - i - 1];
        const d = prev ? c.equity - prev.equity : 0;
        return '<div class="sim-hrow">' +
          '<span class="t">' + timeIt(new Date(c.t)) + '</span>' +
          '<span class="d">' + (d === 0 ? "nessuna variazione" : (d > 0 ? "guadagno" : "perdita") + " di " + Math.abs(d).toFixed(2)) + '</span>' +
          '<span class="n">' + (S.sim.curve.length - i) + '</span>' +
          '<span class="v" style="color:' + col(c.equity - SIM_START) + '">' + c.equity.toFixed(0) + '</span>' +
        '</div>';
      }).join("");
  }

  drawSimChart();
}

function drawSimChart(){
  const cv = $("simChart");
  if(!cv) return;
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth || 900, h = 150;
  if(cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
  }
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const pts = S.sim.curve;
  const lbl = $("simChartLbl");
  if(!pts.length){
    ctx.fillStyle = "#5b6675";
    ctx.font = "12px ui-monospace,monospace";
    ctx.textAlign = "center";
    ctx.fillText("In attesa del primo ciclo", w / 2, h / 2);
    if(lbl) lbl.textContent = "\u2014";
    return;
  }

  const pad = { l: 6, r: 6, t: 10, b: 16 };
  const vals = pts.map(p => p.equity);
  let lo = Math.min(...vals, SIM_START), hi = Math.max(...vals, SIM_START);
  if(hi - lo < 1){ hi += 1; lo -= 1; }
  const span = hi - lo;
  lo -= span * 0.08; hi += span * 0.08;

  const X = i => pad.l + (pts.length === 1 ? (w - pad.l - pad.r) / 2 : i * (w - pad.l - pad.r) / (pts.length - 1));
  const Y = v => pad.t + (1 - (v - lo) / (hi - lo)) * (h - pad.t - pad.b);

  // linea del capitale iniziale
  ctx.strokeStyle = "rgba(120,132,148,.35)";
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.l, Y(SIM_START));
  ctx.lineTo(w - pad.r, Y(SIM_START));
  ctx.stroke();
  ctx.setLineDash([]);

  const last = vals[vals.length - 1];
  const up = last >= SIM_START;
  const stroke = up ? "#1fd18b" : "#ff5c6c";

  // area
  const grad = ctx.createLinearGradient(0, pad.t, 0, h - pad.b);
  grad.addColorStop(0, up ? "rgba(31,209,139,.28)" : "rgba(255,92,108,.26)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.beginPath();
  ctx.moveTo(X(0), Y(vals[0]));
  vals.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
  ctx.lineTo(X(vals.length - 1), h - pad.b);
  ctx.lineTo(X(0), h - pad.b);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // linea
  ctx.beginPath();
  vals.forEach((v, i) => { i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)); });
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.8;
  ctx.lineJoin = "round";
  ctx.stroke();

  // punto finale
  ctx.beginPath();
  ctx.arc(X(vals.length - 1), Y(last), 3, 0, Math.PI * 2);
  ctx.fillStyle = stroke;
  ctx.fill();

  if(lbl){
    const d = last - SIM_START;
    lbl.textContent = last.toFixed(0) + " unit\xE0 \xB7 " + (d >= 0 ? "+" : "") + d.toFixed(0) + " (" + (d / SIM_START * 100).toFixed(2) + "%)";
    lbl.style.color = up ? "var(--up)" : "var(--down)";
  }
}

function saveSim(){
  try{ localStorage.setItem("mr_sim", JSON.stringify(S.sim)); }catch(e){}
}

function bindSimButtons(){
  const b = $("simNow");
  if(b) b.addEventListener("click", () => {
    if(!S.assets.length){ toast("Nessun dato", "Attendi il primo aggiornamento dei mercati", "info"); return; }
    simCycle(true);
    toast("Ciclo eseguito", S.sim.lastOps.length ? S.sim.lastOps.length + " operazioni" : "nessuna operazione", "info");
  });
  const r = $("simReset");
  if(r) r.addEventListener("click", () => {
    S.sim = { cash: SIM_START, positions: {}, closed: [], curve: [], lastCycleT: null, lastOps: [], cycles: 0 };
    saveSim();
    renderSim();
    toast("Simulazione azzerata", "Capitale riportato a " + SIM_START.toLocaleString("it-IT") + " unit\xE0", "info");
  });
}
function loadSim(){
  try{
    const s = JSON.parse(localStorage.getItem("mr_sim") || "null");
    if(s && typeof s === "object"){
      S.sim = Object.assign({ cash: SIM_START, positions: {}, closed: [], curve: [], lastCycleT: null, lastOps: [], cycles: 0 }, s);
    }
  }catch(e){}
  simInit();
}

/* ============================================================
   LOGIN
   ============================================================ */
async function sha256(str){
  try{
    if(window.crypto && crypto.subtle){
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,"0")).join("");
    }
  }catch(e){}
  // fallback deterministico (solo se crypto.subtle non \xE8 disponibile)
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for(let i=0;i<str.length;i++){
    h1 = (h1 ^ str.charCodeAt(i)) * 16777619 >>> 0;
    h2 = (h2 + str.charCodeAt(i) * (i+7)) >>> 0;
  }
  return "fb" + h1.toString(16) + h2.toString(16);
}

function getAccount(){
  try{ return JSON.parse(localStorage.getItem("mr_account") || "null"); }catch(e){ return null; }
}
function setSession(u){
  try{ localStorage.setItem("mr_session", JSON.stringify({ u, t: Date.now() })); }catch(e){}
}
function getSession(){
  try{ return JSON.parse(localStorage.getItem("mr_session") || "null"); }catch(e){ return null; }
}
function clearSession(){
  try{ localStorage.removeItem("mr_session"); }catch(e){}
}

let gateMode = "login";

const b64d = (x) => Uint8Array.from(atob(x), c => c.charCodeAt(0));
async function vaultOpen(env, user, pass){
  const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(user).trim().toLowerCase() + "::" + pass), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64d(env.salt), iterations: env.iter, hash: "SHA-256" }, km, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(env.iv) }, key, b64d(env.ct));
  return JSON.parse(new TextDecoder().decode(pt));
}
function normRepo(x){
  const r = String(x || "").trim().replace(/^https?:\\/\\/github\\.com\\//, "").replace(/\\.git$/, "").replace(/\\/+$/, "");
  return /^[\\w.-]+\\/[\\w.-]+$/.test(r) ? r : "";
}
// scarica e decifra lo stato; e.bad = credenziali errate
async function srvLoad(repo, u, p){
  const r = await fetch("https://raw.githubusercontent.com/" + repo + "/data/state.enc.json?t=" + Date.now(), { cache: "no-store" });
  if(!r.ok) throw new Error(r.status === 404 ? "stato non trovato: il workflow ha gi\xE0 girato almeno una volta?" : "HTTP " + r.status);
  let env;
  try{ env = await r.json(); }catch(e){ throw new Error("stato non valido"); }
  try{ return await vaultOpen(env, u, p); }
  catch(e){ const x = new Error("credenziali"); x.bad = true; throw x; }
}

function showGate(mode, msg){
  gateMode = "login";
  $("gate").classList.add("on");
  $("gateTitle").textContent = "Market Radar";
  $("gatePass2Wrap").classList.add("gate-hide");
  $("gateRepoWrap").classList.toggle("gate-hide", !!srvRepo());
  if(srvRepo()) $("gateRepo").value = "";
  $("gateBtn").textContent = "Entra";
  $("gateBtn").disabled = false;
  $("gateErr").textContent = msg || "";
  $("gatePass").value = "";
  setTimeout(() => { $("gateUser").focus(); }, 60);
}

async function submitGate(e){
  e.preventDefault();
  const u = $("gateUser").value.trim();
  const p = $("gatePass").value;
  const err = $("gateErr");
  err.textContent = "";
  const repo = srvRepo() || normRepo($("gateRepo").value);
  if(!repo){ err.textContent = "Indica il repository GitHub nel formato utente/repo."; return; }
  if(!u || !p){ err.textContent = "Inserisci utente e password."; return; }
  if(!(window.crypto && crypto.subtle)){ err.textContent = "Serve una connessione sicura (https) per decifrare i dati."; return; }
  $("gateBtn").disabled = true; $("gateBtn").textContent = "Verifica\u2026";
  try{
    await srvLoad(repo, u, p);
  }catch(ex){
    $("gateBtn").disabled = false; $("gateBtn").textContent = "Entra";
    err.textContent = ex.bad ? "Utente o password non corretti." : "Impossibile leggere il server: " + ex.message;
    $("gatePass").value = "";
    return;
  }
  if(!srvRepo()){ S.settings.server = repo; saveSettings(); }
  SRV.cred = { u, p };
  try{ sessionStorage.setItem("mr_cred", JSON.stringify(SRV.cred)); }catch(e2){}
  S.user = u;
  enterApp();
}

function enterApp(){
  $("gate").classList.remove("on");
  $("gatePass").value = "";
  $("gatePass2").value = "";
  $("gateErr").textContent = "";
  startApp();
  if(S.settings.cycleNotif && "Notification" in window && Notification.permission === "default"){
    Notification.requestPermission().catch(() => {});
  }
}

function lockApp(msg){
  clearSession();
  try{ sessionStorage.removeItem("mr_cred"); }catch(e){}
  SRV.cred = null; SRV.ok = false;
  S.user = null;
  if(S.timer) clearInterval(S.timer);
  S.timer = null;
  showGate("login", typeof msg === "string" ? msg : "");
}

/* ============================================================
   PERSISTENZA
   ============================================================ */
function load(){
  try{
    const s = JSON.parse(localStorage.getItem("mr_settings") || "null");
    if(s) S.settings = Object.assign({}, DEFAULTS, s);
  }catch(e){}
  try{
    const w = JSON.parse(localStorage.getItem("mr_watch") || "[]");
    if(Array.isArray(w)) S.watch = new Set(w);
  }catch(e){}
  try{
    const a = JSON.parse(localStorage.getItem("mr_alerts") || "[]");
    if(Array.isArray(a)) S.alerts = a;
  }catch(e){}
  try{
    const f = JSON.parse(localStorage.getItem("mr_feed") || "[]");
    if(Array.isArray(f)) S.feed = f;
  }catch(e){}
}
function saveSettings(){ try{ localStorage.setItem("mr_settings", JSON.stringify(S.settings)); }catch(e){} }
function saveWatch(){ try{ localStorage.setItem("mr_watch", JSON.stringify([...S.watch])); }catch(e){} }
function saveAlerts(){ try{ localStorage.setItem("mr_alerts", JSON.stringify(S.alerts)); }catch(e){} }
function savePortfolio(){
  try{
    localStorage.setItem("mr_portfolio", JSON.stringify({
      positions: S.positions, realized: S.realized,
      lastReportDay: S.lastReportDay, lastReport: S.lastReport
    }));
  }catch(e){}
}
function loadPortfolio(){
  try{
    const p = JSON.parse(localStorage.getItem("mr_portfolio") || "null");
    if(p){
      if(p.positions && typeof p.positions === "object") S.positions = p.positions;
      if(Array.isArray(p.realized)) S.realized = p.realized;
      if(p.lastReportDay) S.lastReportDay = p.lastReportDay;
      if(p.lastReport) S.lastReport = p.lastReport;
    }
  }catch(e){}
}

/* ============================================================
   RENDER
   ============================================================ */
function visible(){
  let list = S.assets;
  if(S.cls !== "all") list = list.filter(a => a.cls === S.cls);
  if(S.reg !== "all") list = list.filter(a => a.region === S.reg);
  if(S.starOnly) list = list.filter(a => S.watch.has(a.sym));
  if(S.buyOnly) list = list.filter(a => a.sig.state === "buy");
  if(S.q){
    const q = S.q.toLowerCase();
    list = list.filter(a => a.sym.toLowerCase().includes(q) || a.name.toLowerCase().includes(q) || a.longName.toLowerCase().includes(q));
  }
  return list;
}

function stateBadge(sig){
  if(sig.state === "buy") return '<span class="badge buy">Ingresso</span>';
  if(sig.state === "watch") return '<span class="badge watch">Osserva</span>';
  return '<span class="badge wait">Attendi</span>';
}

function scoreColor(s){
  if(s >= 68) return "var(--up)";
  if(s >= 50) return "var(--gold)";
  return "var(--dim2)";
}

function render(){
  const list = visible();
  const tb = $("tbody");

  if(!S.assets.length){
    tb.innerHTML = '<tr><td colspan="9" class="empty">Nessun dato disponibile. Le fonti pubbliche potrebbero essere temporaneamente irraggiungibili: riprova con "Aggiorna".</td></tr>';
  } else if(!list.length){
    tb.innerHTML = '<tr><td colspan="9" class="empty">Nessuno strumento corrisponde ai filtri attivi.</td></tr>';
  } else {
    tb.innerHTML = list.map(a => {
      const c24 = a.chg24 == null ? "flat" : (a.chg24 > 0 ? "up" : (a.chg24 < 0 ? "down" : "flat"));
      const c7 = a.chg7 == null ? "flat" : (a.chg7 > 0 ? "up" : (a.chg7 < 0 ? "down" : "flat"));
      const rsi = a.sig.rsi;
      const rsiCls = rsi == null ? "" : (rsi >= 70 ? "hot" : (rsi <= 30 ? "cold" : ""));
      const starred = S.watch.has(a.sym);
      return '<tr data-sym="' + esc(a.sym) + '">' +
        '<td><div class="asset">' +
          '<button class="star ' + (starred ? "on" : "") + '" data-star="' + esc(a.sym) + '" aria-label="Watchlist">' +
            '<svg viewBox="0 0 24 24" fill="' + (starred ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2"><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9z"/></svg>' +
          '</button>' +
          '<div style="min-width:0"><div class="sym">' + esc(a.sym) + '<span class="cls">' + esc(a.cls) + '</span></div>' +
          '<div class="nm">' + esc(a.longName) + '</div></div>' +
        '</div></td>' +
        '<td class="px">' + fmtPrice(a.price) + '</td>' +
        '<td class="num ' + c24 + '">' + fmtPct(a.chg24) + '</td>' +
        '<td class="num ' + c7 + '">' + fmtPct(a.chg7) + '</td>' +
        '<td class="l"><canvas class="spark" data-spark="' + esc(a.sym) + '" width="192" height="60"></canvas></td>' +
        '<td class="rsi ' + rsiCls + '">' + (rsi == null ? "\u2014" : rsi.toFixed(0)) + '</td>' +
        '<td><div class="score-cell"><div class="score-bar"><i style="width:' + a.sig.score + '%;background:' + scoreColor(a.sig.score) + '"></i></div><span class="score-n">' + a.sig.score + '</span></div></td>' +
        '<td>' + stateBadge(a.sig) + (a.sig.risky ? ' <span class="badge risk">Rischio</span>' : '') + '</td>' +
        '<td><button class="bell ' + (S.alerts.some(x => x.sym === a.sym) ? "on" : "") + '" data-bell="' + esc(a.sym) + '" aria-label="Imposta avviso">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>' +
        '</button></td>' +
      '</tr>';
    }).join("");
  }

  // KPI
  const buys = S.assets.filter(a => a.sig.state === "buy");
  $("kBuy").textContent = S.assets.length ? buys.length : "\u2014";
  $("kBuyS").textContent = S.assets.length ? ("su " + S.assets.length + " strumenti \xB7 soglia " + S.settings.threshold) : "in attesa dei dati";

  if(S.assets.length){
    const best = S.assets[0];
    $("kBest").textContent = best.sym;
    $("kBestS").textContent = "score " + best.sig.score + " \xB7 " + fmtPct(best.chg24) + " 24 h";
    const worst = S.assets[S.assets.length-1];
    $("kWorst").textContent = worst.sym;
    $("kWorstS").textContent = "score " + worst.sig.score + " \xB7 " + fmtPct(worst.chg24) + " 24 h";
  }

  // breadth
  if(S.assets.length){
    const up = S.assets.filter(a => (a.chg24 || 0) > 0).length;
    const dn = S.assets.filter(a => (a.chg24 || 0) < 0).length;
    const tot = up + dn || 1;
    $("barUp").style.width = (up/tot*100) + "%";
    $("barDown").style.width = (dn/tot*100) + "%";
    $("breadthTxt").textContent = up + " in rialzo \xB7 " + dn + " in calo \xB7 " + Math.round(up/tot*100) + "% positivi";
  }

  // fonti
  $("srcY").textContent = S.srcY;
  $("srcC").textContent = S.srcC;
  $("srcT").textContent = S.lastCycle ? timeIt(S.lastCycle) : "\u2014";
  $("srcN").textContent = S.assets.length || "\u2014";

  renderFeed();
  drawSparks();
  if(S.openSym) renderDrawer(S.openSym);
}

function renderFeed(){
  const f = $("feed");
  $("feedCount").textContent = S.feed.length + (S.feed.length === 1 ? " evento" : " eventi");
  if(!S.feed.length){
    f.innerHTML = '<div class="empty" style="padding:24px 0">Nessun avviso ancora. Il registro si popola quando un segnale cambia stato o un prezzo tocca una soglia che hai impostato.</div>';
    return;
  }
  f.innerHTML = S.feed.slice(0,40).map(x => {
    const ico = x.kind === "buy" ? "\u25B2" : (x.kind === "risk" ? "!" : (x.kind === "watch" ? "\u25C6" : "i"));
    return '<div class="feed-item"><div class="feed-ico ' + x.kind + '">' + ico + '</div>' +
      '<div style="min-width:0"><div class="feed-t">' + x.title + '</div><div class="feed-m">' + esc(x.meta || "") + ' \xB7 ' + dateIt(new Date(x.t)) + '</div></div></div>';
  }).join("");
}

/* ---------- sparkline ---------- */
function drawSparks(){
  document.querySelectorAll("canvas[data-spark]").forEach(cv => {
    const a = S.bySym[cv.dataset.spark];
    if(!a) return;
    const dpr = window.devicePixelRatio || 1;
    const w = 96, h = 30;
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = w + "px"; cv.style.height = h + "px";
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const s = a.series.slice(-60);
    if(s.length < 2) return;
    const mn = Math.min(...s), mx = Math.max(...s);
    const rng = (mx - mn) || 1;
    const up = (a.chg7 || 0) >= 0;
    const col = up ? "#1fd18b" : "#ff5c6c";
    ctx.beginPath();
    s.forEach((v,i) => {
      const x = (i/(s.length-1)) * (w-2) + 1;
      const y = h - 3 - ((v-mn)/rng) * (h-6);
      if(i === 0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.strokeStyle = col; ctx.lineWidth = 1.4; ctx.lineJoin = "round"; ctx.stroke();
    ctx.lineTo(w-1, h); ctx.lineTo(1, h); ctx.closePath();
    const g = ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0, up ? "rgba(31,209,139,.22)" : "rgba(255,92,108,.22)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fill();
  });
}

/* ---------- drawer ---------- */
function renderDrawer(sym){
  const a = S.bySym[sym];
  if(!a) return;
  S.openSym = sym;
  $("dSym").textContent = a.sym;
  $("dName").textContent = a.longName + " \xB7 " + a.cls + " \xB7 " + a.src;

  const c24 = a.chg24 == null ? "flat" : (a.chg24 > 0 ? "up" : (a.chg24 < 0 ? "down" : "flat"));
  const c7 = a.chg7 == null ? "flat" : (a.chg7 > 0 ? "up" : (a.chg7 < 0 ? "down" : "flat"));
  const sig = a.sig;

  const brk = sig.parts.map(p => {
    const v = p[1];
    const col = v > 0 ? "var(--up)" : (v < 0 ? "var(--down)" : "var(--dim2)");
    const txt = v === 0 ? "0" : (v > 0 ? "+" + v : String(v));
    return '<div class="brk-row"><div class="lbl">' + esc(p[0]) + '</div><div class="val" style="color:' + col + '">' + txt + '</div></div>';
  }).join("");

  const verdict = sig.state === "buy"
    ? "<b>Il filtro lo colloca in zona di ingresso</b> con un punteggio di " + sig.score + "/100. Significa che struttura di trend, momento e posizionamento rispetto ai massimi sono allineati. Non significa che il prezzo salir\xE0: significa che, se stavi aspettando un punto di osservazione privilegiato, questo \xE8 uno dei candidati migliori del paniere in questo momento."
    : (sig.state === "watch"
      ? "<b>Da tenere sotto osservazione</b> con " + sig.score + "/100. Alcuni fattori sono favorevoli ma non tutti: tipicamente manca l'allineamento del trend o il momento \xE8 debole. Un ingresso qui \xE8 una scommessa sulla continuazione, non un setup completo."
      : "<b>Meglio attendere</b>, punteggio " + sig.score + "/100. La struttura \xE8 sfavorevole o il prezzo \xE8 troppo esteso. Aspettare non \xE8 un'occasione persa: \xE8 la parte del mestiere che protegge il capitale.");

  const myAlerts = S.alerts.filter(x => x.sym === sym);

  $("dBody").innerHTML =
    '<canvas class="big-chart" id="bigChart"></canvas>' +
    '<div class="price-row"><span class="p">' + fmtPrice(a.price) + '</span>' +
      '<span class="c ' + c24 + '">' + fmtPct(a.chg24) + ' 24 h</span>' +
      '<span class="c ' + c7 + '">' + fmtPct(a.chg7) + ' 7 g</span>' +
      '<span style="margin-left:auto">' + stateBadge(sig) + '</span></div>' +
    '<div class="stats">' +
      '<div class="stat"><div class="k">RSI 14</div><div class="v">' + (sig.rsi == null ? "\u2014" : sig.rsi.toFixed(1)) + '</div></div>' +
      '<div class="stat"><div class="k">Volatilit\xE0</div><div class="v">' + (sig.vol == null ? "\u2014" : sig.vol.toFixed(0) + "%") + '</div></div>' +
      '<div class="stat"><div class="k">Score</div><div class="v" style="color:' + scoreColor(sig.score) + '">' + sig.score + '/100</div></div>' +
      '<div class="stat"><div class="k">Massimo rif.</div><div class="v">' + fmtPrice(a.high52) + '</div></div>' +
      '<div class="stat"><div class="k">Minimo rif.</div><div class="v">' + fmtPrice(a.low52) + '</div></div>' +
      '<div class="stat"><div class="k">' + (a.cls === "Crypto" ? "Capitalizzazione" : "Volume") + '</div><div class="v">' + fmtBig(a.mcap || a.volume) + '</div></div>' +
    '</div>' +
    '<div class="sec-t">Come si compone il punteggio</div>' +
    '<div class="brk">' + brk + '</div>' +
    '<div class="verdict">' + verdict + '</div>' +
    '<div class="sec-t">Avviso di prezzo</div>' +
    '<div class="alert-form">' +
      '<select id="alDir"><option value="above">Sale sopra</option><option value="below">Scende sotto</option></select>' +
      '<input id="alPrice" type="number" step="any" placeholder="' + fmtPrice(a.price) + '" value="' + (a.price != null ? Number(a.price.toFixed(4)) : "") + '">' +
      '<button class="btn primary" id="alAdd">Aggiungi</button>' +
    '</div>' +
    '<div class="alist" id="alist">' + (myAlerts.length ? myAlerts.map((x,i) =>
      '<div class="aitem"><span class="g">' + (x.dir === "above" ? "sopra" : "sotto") + ' ' + fmtPrice(x.price) + (x.fired ? " \xB7 scattato" : "") + '</span>' +
      '<button data-del="' + esc(x.sym) + '|' + i + '" aria-label="Rimuovi"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>'
    ).join("") : '<div style="font-size:11.5px;color:var(--dim2)">Nessuna soglia impostata per questo strumento.</div>') + '</div>';

  drawBig(a);

  $("alAdd").addEventListener("click", () => {
    const dir = $("alDir").value;
    const p = parseFloat($("alPrice").value);
    if(!isFinite(p) || p <= 0){ toast("Valore non valido", "Inserisci un prezzo maggiore di zero", "risk"); return; }
    S.alerts.push({ sym, dir, price: p, fired: false });
    saveAlerts();
    toast("Avviso impostato", sym + " " + (dir === "above" ? "sopra" : "sotto") + " " + fmtPrice(p), "info");
    renderDrawer(sym);
    render();
  });

  $("alist").querySelectorAll("button[data-del]").forEach(b => {
    b.addEventListener("click", () => {
      const [s, i] = b.dataset.del.split("|");
      const idx = S.alerts.findIndex((x, k) => x.sym === s && k === parseInt(i,10));
      if(idx >= 0) S.alerts.splice(idx,1);
      saveAlerts(); renderDrawer(sym); render();
    });
  });
}

function drawBig(a){
  const cv = $("bigChart");
  if(!cv) return;
  const rect = cv.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(280, rect.width), h = 190;
  cv.width = w*dpr; cv.height = h*dpr;
  cv.style.height = h + "px";
  const ctx = cv.getContext("2d");
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);

  const s = a.series.slice(-90);
  if(s.length < 2) return;
  const mn = Math.min(...s), mx = Math.max(...s);
  const rng = (mx-mn) || 1;
  const padL = 8, padR = 8, padT = 14, padB = 18;
  const iw = w - padL - padR, ih = h - padT - padB;
  const up = (a.chg7 || 0) >= 0;
  const col = up ? "#1fd18b" : "#ff5c6c";

  // griglia
  ctx.strokeStyle = "rgba(42,53,67,.55)"; ctx.lineWidth = 1;
  for(let i=0;i<=3;i++){
    const y = padT + (ih/3)*i;
    ctx.beginPath(); ctx.moveTo(padL,y); ctx.lineTo(w-padR,y); ctx.stroke();
  }

  const X = i => padL + (i/(s.length-1))*iw;
  const Y = v => padT + ih - ((v-mn)/rng)*ih;

  // area
  ctx.beginPath();
  s.forEach((v,i) => { if(i===0) ctx.moveTo(X(i),Y(v)); else ctx.lineTo(X(i),Y(v)); });
  ctx.lineTo(X(s.length-1), padT+ih); ctx.lineTo(X(0), padT+ih); ctx.closePath();
  const g = ctx.createLinearGradient(0,padT,0,padT+ih);
  g.addColorStop(0, up ? "rgba(31,209,139,.26)" : "rgba(255,92,108,.26)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fill();

  // linea
  ctx.beginPath();
  s.forEach((v,i) => { if(i===0) ctx.moveTo(X(i),Y(v)); else ctx.lineTo(X(i),Y(v)); });
  ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.lineJoin = "round"; ctx.stroke();

  // ultimo punto
  const lx = X(s.length-1), ly = Y(s[s.length-1]);
  ctx.beginPath(); ctx.arc(lx,ly,3.2,0,Math.PI*2);
  ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.arc(lx,ly,6.5,0,Math.PI*2);
  ctx.strokeStyle = up ? "rgba(31,209,139,.35)" : "rgba(255,92,108,.35)"; ctx.lineWidth = 2; ctx.stroke();

  // etichette
  ctx.fillStyle = "#5f6b7a"; ctx.font = "10px ui-monospace,monospace";
  ctx.textAlign = "left"; ctx.fillText(fmtPrice(mx), padL, padT - 4);
  ctx.fillText(fmtPrice(mn), padL, h - 5);
  ctx.textAlign = "right";
  ctx.fillText(a.tf === "1h" ? "ultime " + s.length + " ore" : "ultime " + s.length + " sedute", w - padR, h - 5);
}

/* ============================================================
   EVENTI
   ============================================================ */
$("tabs").addEventListener("click", e => {
  const b = e.target.closest(".tab");
  if(!b) return;
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("on"));
  b.classList.add("on");
  S.cls = b.dataset.cls;
  render();
});

$("search").addEventListener("input", e => { S.q = e.target.value.trim(); render(); });

$("regions").addEventListener("click", e => {
  const b = e.target.closest(".tab");
  if(!b) return;
  $("regions").querySelectorAll(".tab").forEach(t => t.classList.remove("on"));
  b.classList.add("on");
  S.reg = b.dataset.reg;
  render();
});

$("chipStar").addEventListener("click", () => {
  S.starOnly = !S.starOnly;
  $("chipStar").classList.toggle("on", S.starOnly);
  render();
});
$("chipBuy").addEventListener("click", () => {
  S.buyOnly = !S.buyOnly;
  $("chipBuy").classList.toggle("on", S.buyOnly);
  render();
});

$("tbody").addEventListener("click", e => {
  const star = e.target.closest("[data-star]");
  if(star){
    e.stopPropagation();
    const s = star.dataset.star;
    if(S.watch.has(s)) S.watch.delete(s); else S.watch.add(s);
    saveWatch(); render();
    return;
  }
  const bell = e.target.closest("[data-bell]");
  if(bell){
    e.stopPropagation();
    openDrawer(bell.dataset.bell);
    return;
  }
  const tr = e.target.closest("tr[data-sym]");
  if(tr) openDrawer(tr.dataset.sym);
});

function openDrawer(sym){
  renderDrawer(sym);
  $("drawer").classList.add("on");
  $("drawer").setAttribute("aria-hidden","false");
  $("scrim").classList.add("on");
}
function closeDrawer(){
  $("drawer").classList.remove("on");
  $("drawer").setAttribute("aria-hidden","true");
  $("scrim").classList.remove("on");
  S.openSym = null;
}
$("dClose").addEventListener("click", closeDrawer);
$("scrim").addEventListener("click", closeDrawer);
document.addEventListener("keydown", e => { if(e.key === "Escape"){ closeDrawer(); closeModal(); } });

$("btnRefresh").addEventListener("click", () => refresh(true));

/* ---------- impostazioni ---------- */
function openModal(){
  $("setInterval").value = String(S.settings.interval);
  $("setThreshold").value = String(S.settings.threshold);
  $("setServer").value = S.settings.server || "";
  $("tgNotif").classList.toggle("on", S.settings.notif);
  $("tgSound").classList.toggle("on", S.settings.sound);
  $("tgDigest").classList.toggle("on", S.settings.digest);
  $("tgCycle").classList.toggle("on", S.settings.cycleNotif);
  $("tgReport").classList.toggle("on", S.settings.report);
  $("modal").classList.add("on");
}
function closeModal(){ $("modal").classList.remove("on"); }
$("btnSettings").addEventListener("click", openModal);
$("mClose").addEventListener("click", closeModal);
$("modal").addEventListener("click", e => { if(e.target === $("modal")) closeModal(); });

$("tgNotif").addEventListener("click", async () => {
  const on = !$("tgNotif").classList.contains("on");
  if(on && "Notification" in window && Notification.permission !== "granted"){
    const p = await Notification.requestPermission();
    if(p !== "granted"){
      toast("Permesso negato", "Il browser non ha autorizzato le notifiche", "risk");
      return;
    }
  }
  $("tgNotif").classList.toggle("on", on);
  S.settings.notif = on;
});
$("tgSound").addEventListener("click", () => {
  S.settings.sound = !S.settings.sound;
  $("tgSound").classList.toggle("on", S.settings.sound);
  if(S.settings.sound) beep();
});
$("tgDigest").addEventListener("click", () => {
  S.settings.digest = !S.settings.digest;
  $("tgDigest").classList.toggle("on", S.settings.digest);
});
$("tgCycle").addEventListener("click", () => {
  S.settings.cycleNotif = !S.settings.cycleNotif;
  $("tgCycle").classList.toggle("on", S.settings.cycleNotif);
  saveSettings();
});
$("tgReport").addEventListener("click", () => {
  S.settings.report = !S.settings.report;
  $("tgReport").classList.toggle("on", S.settings.report);
  saveSettings();
});

$("mSave").addEventListener("click", () => {
  S.settings.interval = parseInt($("setInterval").value, 10) || 60;
  S.settings.threshold = parseInt($("setThreshold").value, 10) || 68;
  S.settings.server = ($("setServer").value || "").trim();
  saveSettings();
  srvFetch();
  restartTimer();
  closeModal();
  render();
  toast("Impostazioni salvate", "Aggiornamento ogni " + (S.settings.interval >= 3600 ? "ora" : S.settings.interval/60 + " min"), "info");
});

$("mReset").addEventListener("click", () => {
  S.feed = [];
  try{ localStorage.removeItem("mr_feed"); }catch(e){}
  renderFeed();
  toast("Registro azzerato", "Gli avvisi ripartiranno dal prossimo ciclo", "info");
});

/* ---------- timer ---------- */
function restartTimer(){
  if(S.timer) clearInterval(S.timer);
  S.countdown = S.settings.interval;
  S.timer = setInterval(() => {
    S.countdown--;
    if(S.countdown <= 0){
      S.countdown = S.settings.interval;
      refresh(false);
    }
    updateCountdown();
  }, 1000);
  updateCountdown();
}
function updateCountdown(){
  const c = Math.max(0, S.countdown);
  const m = Math.floor(c/60), s = c%60;
  $("kNext").textContent = m + ":" + String(s).padStart(2,"0");
  $("kNextS").textContent = "auto ogni " + (S.settings.interval >= 3600 ? "60 min" : S.settings.interval/60 + " min");
}

setInterval(() => { $("clock").textContent = timeIt(new Date()); }, 1000);
$("clock").textContent = timeIt(new Date());

window.addEventListener("resize", () => { if(S.openSym) drawBig(S.bySym[S.openSym]); drawSimChart(); });

/* ============================================================
   SERVER SEMPRE ATTIVO (GitHub Actions) \u2014 legge lo stato calcolato dal server
   ============================================================ */
const SRV = { data: null, ok: false, err: null, repo: "", tab: "day", cred: null };
const romeFmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" });

function srvRepo(){
  let r = String(S.settings.server || "").trim().replace(/^https?:\\/\\/github\\.com\\//, "").replace(/\\.git$/, "").replace(/\\/+$/, "");
  if(!r){
    const m = location.hostname.match(/^([^.]+)\\.github\\.io$/);
    if(m){
      const p = location.pathname.split("/").filter(Boolean)[0];
      r = p && !/\\.html?$/.test(p) ? m[1] + "/" + p : m[1] + "/" + m[1] + ".github.io";
    }
  }
  return /^[\\w.-]+\\/[\\w.-]+$/.test(r) ? r : "";
}

// versione con server: il browser NON simula mai e non ricorda nessuna simulazione locale.
// Si vede soltanto quella del server, quindi un refresh non fa ripartire nulla.
simCycle = function(){ return; };
saveSim = function(){ return; };
loadSim = function(){ S.sim = null; simInit(); };

async function srvFetch(){
  SRV.repo = srvRepo();
  if(!SRV.repo){ SRV.ok = false; SRV.data = null; srvRender(); return; }
  if(!SRV.cred) return;
  try{
    const d = await srvLoad(SRV.repo, SRV.cred.u, SRV.cred.p);
    if(d && d.empty){ SRV.ok = false; SRV.empty = true; SRV.err = "nessun ciclo eseguito"; SRV.workerErr = d.workerError ? d.workerError.msg : ""; srvRender(); return; }
    SRV.empty = false;
    if(!d || !d.sim) throw new Error("stato non valido");
    SRV.data = d; SRV.ok = true; SRV.err = null;
    S.sim = JSON.parse(JSON.stringify(d.sim));
    simInit();
  }catch(e){
    if(e && e.bad){ lockApp("La password \xE8 cambiata: accedi di nuovo."); return; }
    SRV.ok = false; SRV.err = String(e && e.message || e);
  }
  srvRender();
  try{ renderSim(); }catch(e){}
}

const srvSign = v => (v >= 0 ? "+" : "") + v.toFixed(2);
const srvCol = v => v > 0 ? "var(--up)" : (v < 0 ? "var(--down)" : "var(--dim)");
function srvAgo(t){
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  return m < 1 ? "adesso" : (m < 60 ? m + " min fa" : (m < 1440 ? Math.round(m / 60) + " h fa" : Math.round(m / 1440) + " g fa"));
}

// righe ordinate dal pi\xF9 recente; la variazione di capitale \xE8 calcolata rispetto alla chiusura del periodo precedente
function srvRows(map, base){
  const keys = Object.keys(map || {}).sort();
  let prev = base;
  const rows = keys.map(k => {
    const b = map[k];
    const open = prev != null ? prev : b.eqOpen;
    const eq = b.eqClose != null && open != null ? b.eqClose - open : null;
    if(b.eqClose != null) prev = b.eqClose;
    return { k, b, eq };
  });
  return rows.reverse();
}
function srvTable(rows, limit, label){
  if(!rows.length) return '<div class="empty" style="padding:14px 0">Nessun dato ancora.</div>';
  const sh = rows.slice(0, limit);
  const tot = rows.reduce((t, r) => ({ buys: t.buys + r.b.buys, sells: t.sells + r.b.sells, wins: t.wins + r.b.wins, losses: t.losses + r.b.losses, pnl: t.pnl + r.b.pnl }), { buys: 0, sells: 0, wins: 0, losses: 0, pnl: 0 });
  const line = (name, b, eq, cls) => '<tr class="' + (cls || "") + '"><td>' + esc(name) + '</td><td>' + b.buys + '</td><td>' + b.sells + '</td><td>' + b.wins + ' / ' + b.losses +
    '</td><td style="color:' + srvCol(b.pnl) + '">' + srvSign(b.pnl) + '</td><td style="color:' + (eq == null ? "var(--dim2)" : srvCol(eq)) + '">' + (eq == null ? "\u2014" : srvSign(eq)) + '</td></tr>';
  return '<div class="srv-scroll"><table class="srv-tbl"><thead><tr><th>' + label + '</th><th>Puntate</th><th>Chiuse</th><th>Vinte / perse</th><th>Profit realizzato</th><th>Variaz. capitale</th></tr></thead><tbody>' +
    sh.map(r => line(r.k, r.b, r.eq)).join("") +
    line("Totale", tot, null, "tot") + '</tbody></table></div>';
}

function srvRender(){
  const body = $("srvBody"), dot = $("srvDot"), st = $("srvStat");
  if(!body) return;
  const simBtns = [$("simNow"), $("simReset")];
  simBtns.forEach(b => { if(b) b.style.display = "none"; });

  if(!SRV.repo){
    dot.className = "dot warn"; st.textContent = "non collegato";
    body.innerHTML = '<div class="empty" style="padding:18px 0">Per far girare la simulazione anche a computer spento, apri <b>Impostazioni</b> e scrivi <b>utente/repo</b> del tuo repository GitHub nel campo \xABServer GitHub\xBB.</div>';
    return;
  }
  if(!SRV.ok){
    dot.className = "dot err"; st.textContent = "non raggiungibile";
    body.innerHTML = SRV.empty
      ? '<div class="empty" style="padding:18px 0">Il server non ha ancora eseguito nessun ciclo.<br>Premi <b>Aggiorna ora</b> per avviare la simulazione: poi va avanti da sola.' + (SRV.workerErr ? '<br><span style="color:var(--down)">Ultimo errore: ' + esc(SRV.workerErr) + '</span>' : '') + '</div>'
      : '<div class="empty" style="padding:18px 0">Impossibile leggere lo stato dal server (' + esc(SRV.err || "errore") + ').<br>Riprova tra poco; se persiste controlla il Worker su Cloudflare.</div>';
    return;
  }

  const d = SRV.data, stats = d.stats || { daily: {}, monthly: {}, yearly: {} }, start = d.cfg ? d.cfg.start : 10000;
  const ageMin = (Date.now() - (d.updatedAt || 0)) / 60000;
  dot.className = "dot " + (ageMin <= 20 ? "pulse" : (ageMin <= 90 ? "warn" : "err"));
  st.textContent = (d.health && d.health.ok === false ? "dati di mercato assenti" : "attivo") + " \xB7 ultimo ciclo " + srvAgo(d.updatedAt || 0);

  const today = romeFmt.format(new Date()), mon = today.slice(0, 7), yr = today.slice(0, 4);
  const z = { buys: 0, sells: 0, wins: 0, losses: 0, pnl: 0 };
  const D = stats.daily[today] || z, M = stats.monthly[mon] || z, Y = stats.yearly[yr] || z;
  const allBuys = Object.values(stats.yearly).reduce((s, b) => s + b.buys, 0);
  const allSells = Object.values(stats.yearly).reduce((s, b) => s + b.sells, 0);
  const allWins = Object.values(stats.yearly).reduce((s, b) => s + b.wins, 0);
  const wr = allSells ? Math.round(allWins / allSells * 100) : null;
  const kpi = (k, v, s, c) => '<div class="sim-kpi"><div class="k">' + k + '</div><div class="v" style="' + (c ? "color:" + c : "") + '">' + v + '</div><div class="s">' + s + '</div></div>';

  let h = '<div class="sim-kpis">' +
    kpi("Puntate totali", String(allBuys), allSells + " chiuse" + (wr != null ? " \xB7 " + wr + "% vinte" : "")) +
    kpi("Profit oggi", srvSign(D.pnl), D.buys + " puntate \xB7 " + D.sells + " chiuse", srvCol(D.pnl)) +
    kpi("Profit questo mese", srvSign(M.pnl), M.buys + " puntate \xB7 " + M.sells + " chiuse", srvCol(M.pnl)) +
    kpi("Profit quest'anno", srvSign(Y.pnl), Y.buys + " puntate \xB7 " + Y.sells + " chiuse", srvCol(Y.pnl)) +
  '</div>';

  const T = SRV.tab;
  h += '<div class="srv-tabs">' +
    [["day", "Giorno"], ["month", "Mese"], ["year", "Anno"]].map(t => '<button data-t="' + t[0] + '" class="' + (T === t[0] ? "on" : "") + '">' + t[1] + '</button>').join("") + '</div>';
  h += T === "day" ? srvTable(srvRows(stats.daily, start), 31, "Giorno")
     : T === "month" ? srvTable(srvRows(stats.monthly, start), 24, "Mese")
     : srvTable(srvRows(stats.yearly, start), 20, "Anno");
  h += '<div style="font-size:11px;color:var(--dim2);margin-top:6px">Puntata = un acquisto aperto dal server. Profit realizzato = solo posizioni chiuse nel periodo; la variazione di capitale include anche il non realizzato. Giorni calcolati sul fuso Europe/Rome. Unit&agrave; virtuali.</div>';

  // broker
  const B = d.broker || {};
  const mode = B.enabled ? B.mode : "off";
  const badge = '<span class="srv-badge ' + mode + '">' + (mode === "live" ? "REALE" : mode === "paper" ? "PAPER" : "SPENTO") + '</span>';
  let bx = '<div class="srv-box"><div>' + badge + '<b>Broker esterno</b> ' +
    (mode === "live" ? "&mdash; <span style=\\"color:var(--down)\\">ordini con denaro reale</span>" : mode === "paper" ? "&mdash; conto di prova, nessun denaro reale" : "&mdash; non collegato: la simulazione resta virtuale") + '</div>';
  if(B.error) bx += '<div style="color:var(--down)">' + esc(B.error) + '</div>';
  if(B.halted) bx += '<div style="color:var(--gold)">&#9888; ' + esc(B.halted) + '</div>';
  if(B.enabled && B.account){
    const a = B.account, bs = B.stats || { daily: {}, monthly: {}, yearly: {} };
    const bd = bs.daily[today] || z, bm = bs.monthly[mon] || z, by = bs.yearly[yr] || z;
    const dayChg = a.lastEquity ? a.equity - a.lastEquity : null;
    const eqOf = (map, key) => { const r = srvRows(map, null).find(x => x.k === key); return r && r.eq != null ? r.eq : null; };
    const cell = (e) => e == null ? "\u2014" : '<span style="color:' + srvCol(e) + '">' + srvSign(e) + '</span>';
    bx += '<div>Capitale conto: <b>' + a.equity.toLocaleString("it-IT", { maximumFractionDigits: 2 }) + ' ' + esc(a.currency || "") + '</b> &middot; liquidit&agrave; ' + a.cash.toLocaleString("it-IT", { maximumFractionDigits: 2 }) +
      (dayChg != null ? ' &middot; oggi ' + cell(dayChg) : "") + (B.marketOpen === false ? ' &middot; mercato USA chiuso' : "") + '</div>' +
      '<div>Ordini inviati &mdash; oggi <b>' + (bd.buys + bd.sells) + '</b> &middot; mese <b>' + (bm.buys + bm.sells) + '</b> &middot; anno <b>' + (by.buys + by.sells) + '</b></div>' +
      '<div>Variazione conto &mdash; mese ' + cell(eqOf(bs.monthly, mon)) + ' &middot; anno ' + cell(eqOf(bs.yearly, yr)) + ' <span style="color:var(--dim2)">(include commissioni e slippage; un deposito o prelievo altera il dato)</span></div>';
    if(B.positions && B.positions.length) bx += '<div style="margin-top:6px">Posizioni sul conto: ' + B.positions.map(p => '<b>' + esc(p.symbol) + '</b> ' + srvSign(p.pl)).join(" &middot; ") + '</div>';
    if(B.orders && B.orders.length) bx += '<div style="margin-top:6px">Ultimi ordini: ' + B.orders.slice(0, 6).map(o => (o.side === "buy" ? "compra " : "vendi ") + '<b>' + esc(o.symbol) + '</b>').join(" &middot; ") + '</div>';
    if(B.errors && B.errors.length) bx += '<div style="margin-top:6px;color:var(--down)">Ultimo errore broker: ' + esc(B.errors[0].msg) + '</div>';
  } else if(!B.enabled){
    bx += '<div>Per passare al broker (prima in prova, poi reale) segui la sezione \xABBroker\xBB del README.</div>';
  }
  bx += '</div>';
  h += bx;

  // salute fonti
  if(d.health){
    h += '<div style="font-size:11px;color:var(--dim2);margin-top:10px">Fonti: Yahoo ' + esc(d.health.yahoo || "\u2014") + ' &middot; CoinGecko ' + esc(d.health.crypto || "\u2014") + ' &middot; ' + (d.health.assets || 0) + ' strumenti &middot; ciclo n. ' + (d.sim ? d.sim.cycles : 0) +
      ((d.health.errors && d.health.errors.length) ? ' &middot; <span style="color:var(--gold)">' + esc(d.health.errors[0]) + '</span>' : "") + '</div>';
  }
  if(d.workerError) h += '<div style="font-size:11px;color:var(--down);margin-top:6px">Ultimo errore del server: ' + esc(d.workerError.msg) + '</div>';
  body.innerHTML = h;
  body.querySelectorAll(".srv-tabs button").forEach(b => b.addEventListener("click", () => { SRV.tab = b.dataset.t; srvRender(); }));
}

// ---- versione Cloudflare: il server verifica le credenziali (HTTP Basic) e il browser non decifra nulla ----
srvRepo = function(){ return "cloudflare"; };
function srvAuth(){ return "Basic " + btoa(unescape(encodeURIComponent(SRV.cred.u + ":" + SRV.cred.p))); }
srvLoad = async function(repo, u, p){
  const r = await fetch("/api/state?t=" + Date.now(), { cache: "no-store", headers: { Authorization: "Basic " + btoa(unescape(encodeURIComponent(u + ":" + p))) } });
  if(r.status === 401){ const x = new Error("credenziali"); x.bad = true; throw x; }
  let j = null; try{ j = await r.json(); }catch(e){}
  if(!r.ok) throw new Error((j && j.error) || ("HTTP " + r.status));
  return j;
};
async function srvRun(reset){
  if(!SRV.cred) return;
  if(reset && !confirm("Azzerare la simulazione e ripartire dal capitale iniziale?")) return;
  const b1 = $("srvRunBtn"), b2 = $("srvResetBtn");
  b1.disabled = b2.disabled = true; const old = b1.textContent; b1.textContent = "Attendi\u2026";
  try{
    const r = await fetch("/api/run" + (reset ? "?reset=1" : ""), { method: "POST", headers: { Authorization: srvAuth() } });
    const j = await r.json().catch(() => ({}));
    if(!r.ok) throw new Error(j.error || ("HTTP " + r.status));
  }catch(e){ alert("Esecuzione non riuscita: " + e.message); }
  b1.disabled = b2.disabled = false; b1.textContent = old;
  await srvFetch();
}
$("srvRunBtn").addEventListener("click", () => srvRun(false));
$("srvResetBtn").addEventListener("click", () => srvRun(true));

// il conto alla rovescia in alto segue il ciclo del SERVER (5 minuti dall'ultimo ciclo), non riparte a ogni refresh
updateCountdown = function(){
  const a = $("kNext"), b = $("kNextS");
  if(SRV.ok && SRV.data && SRV.data.updatedAt){
    const rem = Math.ceil((SRV.data.updatedAt + 300000 - Date.now()) / 1000);
    if(rem > 0){
      a.textContent = Math.floor(rem / 60) + ":" + String(rem % 60).padStart(2, "0");
      b.textContent = "prossimo ciclo del server";
    }else{
      a.textContent = "in arrivo";
      b.textContent = "server in ritardo di " + Math.max(1, Math.round(-rem / 60)) + " min";
    }
    return;
  }
  const c = Math.max(0, S.countdown);
  a.textContent = Math.floor(c / 60) + ":" + String(c % 60).padStart(2, "0");
  b.textContent = "auto ogni " + (S.settings.interval >= 3600 ? "60 min" : S.settings.interval / 60 + " min");
};

// il conto alla rovescia segue il server (ultimo ciclo + 5 minuti), non il browser: un refresh non lo azzera
updateCountdown = function(){
  const kn = $("kNext"), ks = $("kNextS");
  if(SRV.ok && SRV.data && SRV.data.updatedAt){
    const c = Math.round((SRV.data.updatedAt + 5 * 60 * 1000 - Date.now()) / 1000);
    kn.textContent = c <= 0 ? "in corso\u2026" : Math.floor(c / 60) + ":" + String(c % 60).padStart(2, "0");
    ks.textContent = "ciclo del server \xB7 ogni 5 min";
  }else{
    kn.textContent = "\u2014"; ks.textContent = "in attesa del server";
  }
};

// al refresh la pagina riparte dall'ultimo stato del server (conservato nella scheda), senza mostrare una simulazione vuota
const _srvLoadPlain = srvLoad;
srvLoad = async function(){
  const d = await _srvLoadPlain.apply(null, arguments);
  if(d && d.sim){ try{ sessionStorage.setItem("mr_state", JSON.stringify(d)); }catch(e){} }
  return d;
};
function srvRestore(){
  try{
    const c = JSON.parse(sessionStorage.getItem("mr_state") || "null");
    if(c && c.sim && SRV.cred){ SRV.data = c; SRV.ok = true; S.sim = JSON.parse(JSON.stringify(c.sim)); simInit(); }
  }catch(e){}
}
const _lockAppPlain = lockApp;
lockApp = function(){ try{ sessionStorage.removeItem("mr_state"); }catch(e){} return _lockAppPlain.apply(null, arguments); };
updateCountdown = function(){
  const kn = $("kNext"), ks = $("kNextS");
  if(SRV.ok && SRV.data && SRV.data.updatedAt){
    const every = (SRV.data.cfg && SRV.data.cfg.everySec) || 300;
    const c = Math.round((SRV.data.updatedAt + every * 1000 - Date.now()) / 1000);
    kn.textContent = c <= 0 ? "in corso\u2026" : Math.floor(c / 60) + ":" + String(c % 60).padStart(2, "0");
    ks.textContent = "ciclo del server \xB7 ogni " + (every % 60 === 0 ? every / 60 + " min" : every + " s");
  }else{
    kn.textContent = "\u2014"; ks.textContent = "in attesa del server";
  }
};

/* ============================================================
   AVVIO
   ============================================================ */
let appStarted = false;
function startApp(){
  if(appStarted) return;
  appStarted = true;
  srvRestore();
  restartTimer();
  render();
  renderSignals();
  renderReport();
  renderSim();
  refresh(false);
  srvFetch();
  setInterval(srvFetch, 60 * 1000);
}

load();
loadPortfolio();
loadSim();
bindSimButtons();

// la simulazione ha il suo battito: ogni 5 minuti, indipendentemente dalla cadenza del cruscotto
setInterval(() => { if(S.assets.length) simCycle(false); }, 30 * 1000);
$("gateForm").addEventListener("submit", submitGate);
$("btnLock").addEventListener("click", lockApp);

(async function boot(){
  let ok = false;
  try{
    const c = JSON.parse(sessionStorage.getItem("mr_cred") || "null");
    const repo = srvRepo();
    if(c && c.u && c.p && repo){
      await srvLoad(repo, c.u, c.p);
      SRV.cred = c; S.user = c.u;
      ok = true;
    }
  }catch(e){ try{ sessionStorage.removeItem("mr_cred"); }catch(e2){} }
  // l'ingresso sta fuori dal try: un errore di disegno non deve riportare al login
  if(ok){ enterApp(); return; }
  showGate("login");
})();
</script>
</body>
</html>`;

// ../engine/universe.mjs
var EQUITIES = [
  // --- Stati Uniti ---
  ["AAPL", "Apple", "Azioni", "USA"],
  ["MSFT", "Microsoft", "Azioni", "USA"],
  ["NVDA", "NVIDIA", "Azioni", "USA"],
  ["TSLA", "Tesla", "Azioni", "USA"],
  ["AMZN", "Amazon", "Azioni", "USA"],
  ["GOOGL", "Alphabet", "Azioni", "USA"],
  ["META", "Meta Platforms", "Azioni", "USA"],
  ["AMD", "AMD", "Azioni", "USA"],
  ["AVGO", "Broadcom", "Azioni", "USA"],
  ["JPM", "JPMorgan Chase", "Azioni", "USA"],
  ["XOM", "Exxon Mobil", "Azioni", "USA"],
  ["UNH", "UnitedHealth", "Azioni", "USA"],
  ["NFLX", "Netflix", "Azioni", "USA"],
  ["ORCL", "Oracle", "Azioni", "USA"],
  ["CRM", "Salesforce", "Azioni", "USA"],
  ["WMT", "Walmart", "Azioni", "USA"],
  ["JNJ", "Johnson & Johnson", "Azioni", "USA"],
  ["PG", "Procter & Gamble", "Azioni", "USA"],
  ["KO", "Coca-Cola", "Azioni", "USA"],
  ["DIS", "Disney", "Azioni", "USA"],
  ["BA", "Boeing", "Azioni", "USA"],
  ["CAT", "Caterpillar", "Azioni", "USA"],
  ["GS", "Goldman Sachs", "Azioni", "USA"],
  ["V", "Visa", "Azioni", "USA"],
  ["MA", "Mastercard", "Azioni", "USA"],
  ["INTC", "Intel", "Azioni", "USA"],
  ["QCOM", "Qualcomm", "Azioni", "USA"],
  ["MU", "Micron", "Azioni", "USA"],
  ["PLTR", "Palantir", "Azioni", "USA"],
  ["COIN", "Coinbase", "Azioni", "USA"],
  // --- Europa ---
  ["ASML.AS", "ASML", "Azioni", "Europa"],
  ["SAP.DE", "SAP", "Azioni", "Europa"],
  ["SIE.DE", "Siemens", "Azioni", "Europa"],
  ["ALV.DE", "Allianz", "Azioni", "Europa"],
  ["MC.PA", "LVMH", "Azioni", "Europa"],
  ["OR.PA", "L'Or\xE9al", "Azioni", "Europa"],
  ["TTE.PA", "TotalEnergies", "Azioni", "Europa"],
  ["AIR.PA", "Airbus", "Azioni", "Europa"],
  ["NESN.SW", "Nestl\xE9", "Azioni", "Europa"],
  ["NOVN.SW", "Novartis", "Azioni", "Europa"],
  ["ROG.SW", "Roche", "Azioni", "Europa"],
  ["UBSG.SW", "UBS", "Azioni", "Europa"],
  ["SHEL.L", "Shell", "Azioni", "Europa"],
  ["AZN.L", "AstraZeneca", "Azioni", "Europa"],
  ["HSBC.L", "HSBC", "Azioni", "Europa"],
  ["ULVR.L", "Unilever", "Azioni", "Europa"],
  ["BP.L", "BP", "Azioni", "Europa"],
  ["RIO.L", "Rio Tinto", "Azioni", "Europa"],
  ["BARC.L", "Barclays", "Azioni", "Europa"],
  ["ENEL.MI", "Enel", "Azioni", "Europa"],
  ["ENI.MI", "Eni", "Azioni", "Europa"],
  ["ISP.MI", "Intesa Sanpaolo", "Azioni", "Europa"],
  ["UCG.MI", "UniCredit", "Azioni", "Europa"],
  ["SAN.MC", "Banco Santander", "Azioni", "Europa"],
  ["ITX.MC", "Inditex", "Azioni", "Europa"],
  // --- Asia e Pacifico ---
  ["7203.T", "Toyota", "Azioni", "Asia"],
  ["6758.T", "Sony", "Azioni", "Asia"],
  ["9984.T", "SoftBank", "Azioni", "Asia"],
  ["6861.T", "Keyence", "Azioni", "Asia"],
  ["005930.KS", "Samsung Electronics", "Azioni", "Asia"],
  ["000660.KS", "SK Hynix", "Azioni", "Asia"],
  ["TSM", "TSMC (ADR)", "Azioni", "Asia"],
  ["2330.TW", "TSMC (Taiwan)", "Azioni", "Asia"],
  ["BABA", "Alibaba (ADR)", "Azioni", "Asia"],
  ["9988.HK", "Alibaba (Hong Kong)", "Azioni", "Asia"],
  ["0700.HK", "Tencent", "Azioni", "Asia"],
  ["1299.HK", "AIA Group", "Azioni", "Asia"],
  ["INFY", "Infosys (ADR)", "Azioni", "Asia"],
  ["RELIANCE.NS", "Reliance Industries", "Azioni", "Asia"],
  ["HDFCBANK.NS", "HDFC Bank", "Azioni", "Asia"],
  ["BHP.AX", "BHP Group", "Azioni", "Asia"],
  ["CBA.AX", "Commonwealth Bank", "Azioni", "Asia"],
  // --- Americhe (non USA) ---
  ["SHOP.TO", "Shopify", "Azioni", "Americhe"],
  ["RY.TO", "Royal Bank of Canada", "Azioni", "Americhe"],
  ["TD.TO", "TD Bank", "Azioni", "Americhe"],
  ["ENB.TO", "Enbridge", "Azioni", "Americhe"],
  ["VALE", "Vale", "Azioni", "Americhe"],
  ["PBR", "Petrobras", "Azioni", "Americhe"],
  ["MELI", "MercadoLibre", "Azioni", "Americhe"],
  ["NU", "Nu Holdings", "Azioni", "Americhe"],
  // --- Asia: altri paesi ---
  ["9983.T", "Fast Retailing", "Azioni", "Asia"],
  ["8035.T", "Tokyo Electron", "Azioni", "Asia"],
  ["8306.T", "Mitsubishi UFJ", "Azioni", "Asia"],
  ["035420.KS", "Naver", "Azioni", "Asia"],
  ["051910.KS", "LG Chem", "Azioni", "Asia"],
  ["2317.TW", "Hon Hai (Foxconn)", "Azioni", "Asia"],
  ["2454.TW", "MediaTek", "Azioni", "Asia"],
  ["3690.HK", "Meituan", "Azioni", "Asia"],
  ["1810.HK", "Xiaomi", "Azioni", "Asia"],
  ["0939.HK", "China Construction Bank", "Azioni", "Asia"],
  ["TCS.NS", "Tata Consultancy", "Azioni", "Asia"],
  ["ICICIBANK.NS", "ICICI Bank", "Azioni", "Asia"],
  ["D05.SI", "DBS Group", "Azioni", "Asia"],
  ["O39.SI", "OCBC Singapore", "Azioni", "Asia"],
  ["BBCA.JK", "Bank Central Asia", "Azioni", "Asia"],
  ["PTT.BK", "PTT Thailandia", "Azioni", "Asia"],
  ["MAYBANK.KL", "Maybank Malaysia", "Azioni", "Asia"],
  ["SM.PM", "SM Investments", "Azioni", "Asia"],
  ["VNM.VN", "Vinamilk Vietnam", "Azioni", "Asia"],
  ["2222.SR", "Saudi Aramco", "Azioni", "Asia"],
  ["1120.SR", "Al Rajhi Bank", "Azioni", "Asia"],
  ["POLI.TA", "Bank Leumi", "Azioni", "Asia"],
  // --- Africa ---
  ["NPN.JO", "Naspers", "Azioni", "Africa"],
  ["FSR.JO", "FirstRand", "Azioni", "Africa"],
  ["SBK.JO", "Standard Bank", "Azioni", "Africa"],
  ["COMI.CA", "Commercial Intl Bank Egitto", "Azioni", "Africa"],
  ["ETIT.LG", "Ecobank", "Azioni", "Africa"],
  ["IAM.PA", "Maroc Telecom", "Azioni", "Africa"]
];
var ETFS = [
  ["SPY", "S&P 500 ETF", "ETF", "USA"],
  ["QQQ", "Nasdaq 100 ETF", "ETF", "USA"],
  ["IWM", "Russell 2000 ETF", "ETF", "USA"],
  ["DIA", "Dow Jones ETF", "ETF", "USA"],
  ["VTI", "Total US Market ETF", "ETF", "USA"],
  ["EEM", "Mercati emergenti ETF", "ETF", "Globale"],
  ["URTH", "MSCI World ETF", "ETF", "Globale"],
  ["VGK", "Europa ETF", "ETF", "Europa"],
  ["EWJ", "Giappone ETF", "ETF", "Asia"],
  ["FXI", "Cina large cap ETF", "ETF", "Asia"],
  ["INDA", "India ETF", "ETF", "Asia"],
  ["EWZ", "Brasile ETF", "ETF", "Americhe"],
  ["GLD", "Oro ETF", "ETF", "Globale"],
  ["SLV", "Argento ETF", "ETF", "Globale"],
  ["USO", "Petrolio ETF", "ETF", "Globale"],
  ["TLT", "Treasury 20+ anni ETF", "ETF", "USA"],
  ["IBIT", "Bitcoin ETF (spot)", "ETF", "Globale"],
  ["ARKK", "ARK Innovation ETF", "ETF", "USA"]
];
var MACRO = [
  // --- Indici globali ---
  ["^GSPC", "S&P 500", "Indici", "USA"],
  ["^IXIC", "Nasdaq Composite", "Indici", "USA"],
  ["^DJI", "Dow Jones", "Indici", "USA"],
  ["^RUT", "Russell 2000", "Indici", "USA"],
  ["^VIX", "Indice VIX", "Indici", "USA"],
  ["^TNX", "Treasury 10 anni", "Indici", "USA"],
  ["^FTSE", "FTSE 100", "Indici", "Europa"],
  ["^GDAXI", "DAX", "Indici", "Europa"],
  ["^FCHI", "CAC 40", "Indici", "Europa"],
  ["^STOXX50E", "Euro Stoxx 50", "Indici", "Europa"],
  ["FTSEMIB.MI", "FTSE MIB", "Indici", "Europa"],
  ["^IBEX", "IBEX 35", "Indici", "Europa"],
  ["^SSMI", "SMI svizzero", "Indici", "Europa"],
  ["^N225", "Nikkei 225", "Indici", "Asia"],
  ["^HSI", "Hang Seng", "Indici", "Asia"],
  ["000001.SS", "Shanghai Composite", "Indici", "Asia"],
  ["^KS11", "KOSPI", "Indici", "Asia"],
  ["^BSESN", "BSE Sensex", "Indici", "Asia"],
  ["^AXJO", "ASX 200", "Indici", "Asia"],
  ["^NSEI", "Nifty 50", "Indici", "Asia"],
  ["^TWII", "Taiwan Weighted", "Indici", "Asia"],
  ["^GSPTSE", "TSX Composite", "Indici", "Americhe"],
  ["^BVSP", "Bovespa", "Indici", "Americhe"],
  ["^MXX", "IPC Messico", "Indici", "Americhe"],
  ["^MERV", "Merval Argentina", "Indici", "Americhe"],
  ["^IPSA", "IPSA Cile", "Indici", "Americhe"],
  ["^COLCAP", "COLCAP Colombia", "Indici", "Americhe"],
  // --- altri listini europei ---
  ["^AEX", "AEX Amsterdam", "Indici", "Europa"],
  ["^OMX", "OMX Stoccolma", "Indici", "Europa"],
  ["^OSEAX", "Oslo Bors", "Indici", "Europa"],
  ["^OMXC25", "OMX Copenaghen", "Indici", "Europa"],
  ["^BFX", "BEL 20 Bruxelles", "Indici", "Europa"],
  ["PSI20.LS", "PSI 20 Lisbona", "Indici", "Europa"],
  ["^ATX", "ATX Vienna", "Indici", "Europa"],
  ["WIG20.WA", "WIG20 Varsavia", "Indici", "Europa"],
  ["^PX", "PX Praga", "Indici", "Europa"],
  ["^BUX", "BUX Budapest", "Indici", "Europa"],
  ["IMOEX.ME", "MOEX Russia", "Indici", "Europa"],
  ["XU100.IS", "BIST 100 Istanbul", "Indici", "Europa"],
  ["^ISEQ", "ISEQ Irlanda", "Indici", "Europa"],
  // --- altri listini asiatici ---
  ["^STI", "Straits Times Singapore", "Indici", "Asia"],
  ["^KLSE", "FTSE Malaysia", "Indici", "Asia"],
  ["^JKSE", "Jakarta Composite", "Indici", "Asia"],
  ["^SET.BK", "SET Thailandia", "Indici", "Asia"],
  ["^PSEI", "PSEi Filippine", "Indici", "Asia"],
  ["^VNINDEX", "VN-Index Vietnam", "Indici", "Asia"],
  ["^TASI.SR", "Tadawul Arabia Saudita", "Indici", "Asia"],
  ["^TA125.TA", "TA-125 Tel Aviv", "Indici", "Asia"],
  ["^DFMGI", "DFM Dubai", "Indici", "Asia"],
  ["^QSI", "QE Qatar", "Indici", "Asia"],
  ["^KSE100", "KSE-100 Pakistan", "Indici", "Asia"],
  ["^CSE", "CSE Colombo", "Indici", "Asia"],
  ["^MSE", "MSE Mongolia", "Indici", "Asia"],
  // --- Africa ---
  ["^JN0U.JO", "JSE Top 40 Sudafrica", "Indici", "Africa"],
  ["^EGX30", "EGX 30 Egitto", "Indici", "Africa"],
  ["^NSE20.KE", "NSE 20 Kenya", "Indici", "Africa"],
  ["^NGSEINDX", "NGX Nigeria", "Indici", "Africa"],
  ["^MASI", "MASI Marocco", "Indici", "Africa"],
  // --- Materie prime ---
  ["GC=F", "Oro (future)", "Materie prime", "Globale"],
  ["SI=F", "Argento (future)", "Materie prime", "Globale"],
  ["PL=F", "Platino", "Materie prime", "Globale"],
  ["PA=F", "Palladio", "Materie prime", "Globale"],
  ["HG=F", "Rame", "Materie prime", "Globale"],
  ["CL=F", "Petrolio WTI", "Materie prime", "Globale"],
  ["BZ=F", "Petrolio Brent", "Materie prime", "Globale"],
  ["NG=F", "Gas naturale", "Materie prime", "Globale"],
  ["ZW=F", "Grano", "Materie prime", "Globale"],
  ["ZC=F", "Mais", "Materie prime", "Globale"],
  ["ZS=F", "Soia", "Materie prime", "Globale"],
  ["KC=F", "Caff\xE8", "Materie prime", "Globale"],
  ["SB=F", "Zucchero", "Materie prime", "Globale"],
  ["CT=F", "Cotone", "Materie prime", "Globale"],
  ["LE=F", "Bovino vivo", "Materie prime", "Globale"],
  // --- Valute ---
  ["EURUSD=X", "Euro / Dollaro", "Valute", "Globale"],
  ["GBPUSD=X", "Sterlina / Dollaro", "Valute", "Globale"],
  ["JPY=X", "Dollaro / Yen", "Valute", "Globale"],
  ["CHF=X", "Dollaro / Franco", "Valute", "Globale"],
  ["AUDUSD=X", "Dollaro australiano", "Valute", "Globale"],
  ["USDCAD=X", "Dollaro / Canadese", "Valute", "Globale"],
  ["NZDUSD=X", "Dollaro neozelandese", "Valute", "Globale"],
  ["EURGBP=X", "Euro / Sterlina", "Valute", "Globale"],
  ["EURJPY=X", "Euro / Yen", "Valute", "Globale"],
  ["EURCHF=X", "Euro / Franco", "Valute", "Globale"],
  ["CNY=X", "Dollaro / Yuan", "Valute", "Asia"],
  ["USDINR=X", "Dollaro / Rupia", "Valute", "Asia"],
  ["USDKRW=X", "Dollaro / Won", "Valute", "Asia"],
  ["USDSGD=X", "Dollaro / Singapore", "Valute", "Asia"],
  ["USDHKD=X", "Dollaro / Hong Kong", "Valute", "Asia"],
  ["USDBRL=X", "Dollaro / Real", "Valute", "Americhe"],
  ["USDMXN=X", "Dollaro / Peso messicano", "Valute", "Americhe"],
  ["USDZAR=X", "Dollaro / Rand", "Valute", "Globale"],
  ["USDTRY=X", "Dollaro / Lira turca", "Valute", "Globale"],
  ["USDSEK=X", "Dollaro / Corona svedese", "Valute", "Europa"],
  ["USDNOK=X", "Dollaro / Corona norvegese", "Valute", "Europa"],
  ["USDPLN=X", "Dollaro / Zloty", "Valute", "Europa"]
];
var CRYPTO = [
  ["bitcoin", "BTC", "Bitcoin"],
  ["ethereum", "ETH", "Ethereum"],
  ["binancecoin", "BNB", "BNB"],
  ["solana", "SOL", "Solana"],
  ["ripple", "XRP", "XRP"],
  ["cardano", "ADA", "Cardano"],
  ["dogecoin", "DOGE", "Dogecoin"],
  ["tron", "TRX", "TRON"],
  ["avalanche-2", "AVAX", "Avalanche"],
  ["chainlink", "LINK", "Chainlink"],
  ["polkadot", "DOT", "Polkadot"],
  ["litecoin", "LTC", "Litecoin"],
  ["bitcoin-cash", "BCH", "Bitcoin Cash"],
  ["stellar", "XLM", "Stellar"],
  ["toncoin", "TON", "Toncoin"],
  ["uniswap", "UNI", "Uniswap"],
  ["near", "NEAR", "NEAR"],
  ["aptos", "APT", "Aptos"],
  ["arbitrum", "ARB", "Arbitrum"],
  ["optimism", "OP", "Optimism"],
  ["shiba-inu", "SHIB", "Shiba Inu"],
  ["hedera-hashgraph", "HBAR", "Hedera"],
  ["internet-computer", "ICP", "Internet Computer"],
  ["filecoin", "FIL", "Filecoin"],
  ["cosmos", "ATOM", "Cosmos"],
  ["algorand", "ALGO", "Algorand"],
  ["vechain", "VET", "VeChain"],
  ["polygon-ecosystem-token", "POL", "Polygon"],
  ["aave", "AAVE", "Aave"],
  ["maker", "MKR", "Maker"],
  ["render-token", "RENDER", "Render"],
  ["injective-protocol", "INJ", "Injective"],
  ["sui", "SUI", "Sui"],
  ["sei-network", "SEI", "Sei"],
  ["pepe", "PEPE", "Pepe"],
  ["dogwifcoin", "WIF", "dogwifhat"],
  ["bonk", "BONK", "Bonk"],
  ["the-graph", "GRT", "The Graph"],
  ["immutable-x", "IMX", "Immutable"],
  ["lido-dao", "LDO", "Lido DAO"]
];
var LITE = /* @__PURE__ */ new Set([
  "AAPL",
  "MSFT",
  "NVDA",
  "TSLA",
  "AMZN",
  "GOOGL",
  "META",
  "AMD",
  "AVGO",
  "JPM",
  "XOM",
  "UNH",
  "NFLX",
  "ORCL",
  "CRM",
  "WMT",
  "JNJ",
  "PG",
  "KO",
  "DIS",
  "BA",
  "CAT",
  "GS",
  "V",
  "MA",
  "INTC",
  "QCOM",
  "MU",
  "PLTR",
  "COIN",
  "SPY",
  "QQQ",
  "IWM",
  "DIA",
  "VTI",
  "EEM",
  "GLD",
  "SLV",
  "USO",
  "TLT",
  "IBIT",
  "ARKK",
  "^GSPC",
  "GC=F",
  "CL=F",
  "bitcoin",
  "ethereum",
  "binancecoin",
  "solana",
  "ripple",
  "cardano",
  "dogecoin",
  "tron",
  "avalanche-2",
  "chainlink",
  "polkadot",
  "litecoin"
]);
var MINI = /* @__PURE__ */ new Set([
  "AAPL",
  "MSFT",
  "NVDA",
  "TSLA",
  "AMZN",
  "GOOGL",
  "META",
  "AMD",
  "AVGO",
  "JPM",
  "SPY",
  "QQQ",
  "IWM",
  "GLD",
  "IBIT",
  "bitcoin",
  "ethereum",
  "solana",
  "ripple",
  "dogecoin"
]);

// ../engine/builders.mjs
function buildFromYahoo(results, metaMap) {
  const out = [];
  for (const item of results) {
    const resp = item.response && item.response[0];
    if (!resp || !resp.meta) continue;
    const m = resp.meta;
    const closes = resp.indicators && resp.indicators.quote && resp.indicators.quote[0] && resp.indicators.quote[0].close || [];
    const series = closes.filter((v) => v != null && isFinite(v));
    if (!series.length) continue;
    const info = metaMap[item.symbol] || [item.symbol, item.symbol, "Azioni", "Globale"];
    const price = m.regularMarketPrice != null ? m.regularMarketPrice : series[series.length - 1];
    const chg24 = m.regularMarketChangePercent != null ? m.regularMarketChangePercent : null;
    let chg7 = null;
    if (series.length >= 8) {
      const base = series[series.length - 8];
      if (base) chg7 = (price / base - 1) * 100;
    }
    out.push({
      sym: info[1],
      ysym: item.symbol,
      name: info[1] + " \xB7 " + info[2],
      label: info[1],
      cls: info[2],
      region: info[3] || "Globale",
      price,
      chg24,
      chg7,
      series,
      tf: "1d",
      high52: m.fiftyTwoWeekHigh || null,
      low52: m.fiftyTwoWeekLow || null,
      volume: m.regularMarketVolume || null,
      longName: m.longName || m.shortName || info[1],
      src: "Yahoo Finance"
    });
  }
  return out;
}
function buildFromCrypto(list) {
  const out = [];
  for (const c of list) {
    const spark = c.sparkline_in_7d && c.sparkline_in_7d.price || [];
    const series = spark.filter((v) => v != null && isFinite(v));
    if (!series.length) continue;
    const meta = CRYPTO.find((x) => x[0] === c.id);
    const sym = meta ? meta[1] : (c.symbol || "").toUpperCase();
    out.push({
      sym,
      ysym: c.id,
      name: sym + " \xB7 " + (c.name || sym),
      label: sym,
      cls: "Crypto",
      region: "Globale",
      price: c.current_price,
      chg24: c.price_change_percentage_24h_in_currency != null ? c.price_change_percentage_24h_in_currency : c.price_change_percentage_24h,
      chg7: c.price_change_percentage_7d_in_currency != null ? c.price_change_percentage_7d_in_currency : null,
      series,
      tf: "1h",
      high52: c.ath || null,
      low52: c.atl || null,
      volume: c.total_volume || null,
      mcap: c.market_cap || null,
      longName: c.name || sym,
      src: "CoinGecko"
    });
  }
  return out;
}

// ../engine/signal.mjs
var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
var avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
function stdev(a) {
  if (a.length < 2) return 0;
  const m = avg(a);
  return Math.sqrt(a.reduce((s, v) => s + (v - m) * (v - m), 0) / (a.length - 1));
}
function fmtPct(v) {
  if (v == null || !isFinite(v)) return "\u2014";
  return (v > 0 ? "+" : "") + v.toFixed(2).replace(".", ",") + "%";
}
function smaAt(arr, n) {
  if (arr.length < n) return null;
  return avg(arr.slice(-n));
}
function rsiCalc(arr, period) {
  if (arr.length < period + 1) return null;
  let gain = 0, loss = 0;
  for (let i = arr.length - period; i < arr.length; i++) {
    const d = arr[i] - arr[i - 1];
    if (d >= 0) gain += d;
    else loss -= d;
  }
  const ag = gain / period, al = loss / period;
  if (al === 0) return 100;
  const rs = ag / al;
  return 100 - 100 / (1 + rs);
}
function realizedVol(arr, tf) {
  if (arr.length < 8) return null;
  const rets = [];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i - 1] > 0) rets.push(arr[i] / arr[i - 1] - 1);
  }
  if (rets.length < 6) return null;
  const slice = rets.slice(-30);
  const ann = tf === "1h" ? Math.sqrt(24 * 365) : Math.sqrt(252);
  return stdev(slice) * ann * 100;
}
function computeSignal(a) {
  const series = a.series || [];
  const tf = a.tf || "1d";
  const price = a.price;
  const parts = [];
  let raw = 0;
  const fastN = tf === "1h" ? 24 : 20;
  const slowN = tf === "1h" ? 120 : 50;
  const smaF = smaAt(series, fastN);
  const smaS = smaAt(series, slowN);
  if (smaF != null && smaS != null && price != null) {
    if (price > smaF && smaF > smaS) {
      raw += 2;
      parts.push(["Prezzo sopra la media breve, che \xE8 sopra la lunga: trend rialzista ordinato", 2]);
    } else if (price > smaF) {
      raw += 1;
      parts.push(["Prezzo sopra la media breve ma struttura non ancora allineata", 1]);
    } else if (price < smaF && smaF < smaS) {
      raw -= 2;
      parts.push(["Prezzo sotto la media breve, che \xE8 sotto la lunga: trend discendente", -2]);
    } else {
      raw -= 1;
      parts.push(["Prezzo sotto la media breve, struttura mista", -1]);
    }
  } else {
    parts.push(["Storico insufficiente per il confronto con le medie mobili", 0]);
  }
  const rsi = rsiCalc(series, 14);
  if (rsi != null) {
    if (rsi >= 75) {
      raw -= 1.5;
      parts.push(["RSI " + rsi.toFixed(0) + ": ipercomprato, ingresso tardivo", -1.5]);
    } else if (rsi >= 65) {
      raw += 0;
      parts.push(["RSI " + rsi.toFixed(0) + ": zona alta ma non estrema", 0]);
    } else if (rsi >= 45) {
      raw += 1;
      parts.push(["RSI " + rsi.toFixed(0) + ": zona neutra con margine di salita", 1]);
    } else if (rsi >= 30) {
      raw += 1.5;
      parts.push(["RSI " + rsi.toFixed(0) + ": area di ipervenduto, possibile rimbalzo", 1.5]);
    } else {
      raw += 1;
      parts.push(["RSI " + rsi.toFixed(0) + ": ipervenduto profondo, rischio di caduta in corso", 1]);
    }
  }
  const m7 = a.chg7;
  if (m7 != null && isFinite(m7)) {
    if (m7 > 5) {
      raw += 1;
      parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": accelerazione netta", 1]);
    } else if (m7 > 1) {
      raw += 0.5;
      parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": positivo", 0.5]);
    } else if (m7 > -1) {
      raw += 0;
      parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": piatto", 0]);
    } else if (m7 > -5) {
      raw -= 0.5;
      parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": in deterioramento", -0.5]);
    } else {
      raw -= 1;
      parts.push(["Momento a 7 giorni " + fmtPct(m7) + ": correzione marcata", -1]);
    }
  }
  const hi = a.high52;
  let dd = null;
  if (hi && price) {
    dd = (price / hi - 1) * 100;
    if (dd > -5) {
      raw -= 0.5;
      parts.push(["A " + dd.toFixed(1) + "% dal massimo: poco margine, rischio di acquisto sui massimi", -0.5]);
    } else if (dd > -15) {
      raw += 0.5;
      parts.push(["A " + dd.toFixed(1) + "% dal massimo: lieve ritracciamento", 0.5]);
    } else if (dd > -30) {
      raw += 1;
      parts.push(["A " + dd.toFixed(1) + "% dal massimo: correzione ampia, margine di recupero", 1]);
    } else {
      raw += 0.5;
      parts.push(["A " + dd.toFixed(1) + "% dal massimo: molto depresso, rischio elevato", 0.5]);
    }
  }
  const vol = realizedVol(series, tf);
  if (vol != null) {
    if (vol > 60) {
      raw -= 1;
      parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: molto alta", -1]);
    } else if (vol > 35) {
      raw -= 0.5;
      parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: sopra la norma", -0.5]);
    } else {
      parts.push(["Volatilit\xE0 realizzata " + vol.toFixed(0) + "%: contenuta", 0]);
    }
  }
  let score = clamp(50 + raw * 7, 0, 100);
  let state = score >= 68 ? "buy" : score >= 50 ? "watch" : "wait";
  if (state === "buy" && rsi != null && rsi > 78) {
    state = "watch";
    parts.push(["Declassato a Osserva: RSI oltre 78", 0]);
  }
  const risky = vol != null && vol > 60 || a.cls === "Crypto" && vol != null && vol > 80;
  return { score: Math.round(score), state, parts, rsi, vol, dd, smaF, smaS, risky };
}

// ../engine/data.mjs
var UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
var T = () => AbortSignal.timeout(25e3);
async function getJson(url) {
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" }, signal: T() });
  if (!r.ok) throw new Error(new URL(url).host + " " + r.status);
  return r.json();
}
function jinaExtract(txt) {
  const i = txt.indexOf("Markdown Content:");
  const body = i >= 0 ? txt.slice(i + 17) : txt;
  const j = body.indexOf("{");
  if (j < 0) throw new Error("payload non riconosciuto");
  return JSON.parse(body.slice(j));
}
async function fetchYahoo(symbols, range = "3mo") {
  const q = "/v7/finance/spark?symbols=" + symbols.map(encodeURIComponent).join(",") + "&range=" + range + "&interval=1d";
  const t1 = "https://query1.finance.yahoo.com" + q, t2 = "https://query2.finance.yahoo.com" + q;
  const attempts = [
    () => getJson(t1),
    () => getJson(t2),
    () => fetch("https://r.jina.ai/" + t1, { signal: T() }).then((r) => {
      if (!r.ok) throw new Error("jina " + r.status);
      return r.text();
    }).then(jinaExtract),
    () => getJson("https://api.allorigins.win/raw?url=" + encodeURIComponent(t1))
  ];
  let lastErr = null;
  for (const fn of attempts) {
    try {
      const d = await fn();
      if (d && d.spark && Array.isArray(d.spark.result) && d.spark.result.length) return d.spark.result;
      throw new Error("struttura inattesa");
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error("fonte non raggiungibile");
}
async function fetchCrypto(list = CRYPTO) {
  const ids = list.map((c) => c[0]).join(",");
  return getJson("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=" + ids + "&order=market_cap_desc&sparkline=true&price_change_percentage=24h,7d");
}
async function pool(fns, limit) {
  const res = new Array(fns.length);
  let i = 0;
  async function worker() {
    while (i < fns.length) {
      const k = i++;
      try {
        res[k] = { status: "fulfilled", value: await fns[k]() };
      } catch (e) {
        res[k] = { status: "rejected", reason: e };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, fns.length) }, worker));
  return res;
}
async function collectAssets(deps = {}, opts = {}) {
  const yahoo = deps.fetchYahoo || fetchYahoo, crypto2 = deps.fetchCrypto || fetchCrypto;
  const set = opts.universe === "mini" ? MINI : opts.universe === "lite" ? LITE : null;
  const pick = (arr) => set ? arr.filter((x) => set.has(x[0])) : arr;
  const eq = pick(EQUITIES), etf = pick(ETFS), mac = pick(MACRO), cry = pick(CRYPTO);
  const metaMap = {};
  eq.concat(etf, mac).forEach((x) => {
    metaMap[x[0]] = x;
  });
  const CHUNK = 18;
  const chunks = (arr) => {
    const o = [];
    for (let i = 0; i < arr.length; i += CHUNK) o.push(arr.slice(i, i + CHUNK));
    return o;
  };
  const groups = set ? chunks(eq.concat(etf, mac).map((x) => x[0])) : [...chunks(eq.map((x) => x[0])), ...chunks(etf.map((x) => x[0])), ...chunks(mac.map((x) => x[0]))];
  const tasks = groups.map((g) => () => yahoo(g, "3mo"));
  tasks.push(() => crypto2(cry));
  const settled = await pool(tasks, 4);
  const failed = [];
  settled.forEach((r, i) => {
    if (r.status !== "fulfilled") failed.push(i);
  });
  if (failed.length) {
    await new Promise((res) => setTimeout(res, 1500));
    const retry = await pool(failed.map((i) => tasks[i]), 2);
    retry.forEach((r, k) => {
      if (r.status === "fulfilled") settled[failed[k]] = r;
    });
  }
  let assets = [], okY = 0, okC = 0;
  const errors = [];
  settled.forEach((r, i) => {
    if (i < groups.length) {
      if (r.status === "fulfilled") {
        assets = assets.concat(buildFromYahoo(r.value, metaMap));
        okY++;
      } else errors.push(String(r.reason && r.reason.message || r.reason));
    } else if (r.status === "fulfilled") {
      assets = assets.concat(buildFromCrypto(r.value));
      okC++;
    } else errors.push("coingecko: " + String(r.reason && r.reason.message || r.reason));
  });
  const seen = /* @__PURE__ */ new Set();
  assets = assets.filter((a) => {
    if (seen.has(a.sym)) return false;
    seen.add(a.sym);
    return true;
  });
  assets.forEach((a) => {
    a.sig = computeSignal(a);
  });
  assets.sort((x, y) => y.sig.score - x.sig.score);
  return { assets, okY, totY: groups.length, okC, errors: [...new Set(errors)].slice(0, 4) };
}

// ../engine/stats.mjs
function lastSunday(y, m) {
  const d = new Date(Date.UTC(y, m + 1, 0));
  return d.getUTCDate() - d.getUTCDay();
}
function romeOffsetH(t) {
  const y = new Date(t).getUTCFullYear();
  return t >= Date.UTC(y, 2, lastSunday(y, 2), 1) && t < Date.UTC(y, 9, lastSunday(y, 9), 1) ? 2 : 1;
}
var dayKey = (t) => new Date(t + romeOffsetH(t) * 36e5).toISOString().slice(0, 10);
var newStats = () => ({ daily: {}, monthly: {}, yearly: {} });
var empty = () => ({ buys: 0, sells: 0, wins: 0, losses: 0, pnl: 0, eqOpen: null, eqClose: null });
function buckets(stats, t) {
  const d = dayKey(t);
  const get = (map, k) => map[k] || (map[k] = empty());
  return [get(stats.daily, d), get(stats.monthly, d.slice(0, 7)), get(stats.yearly, d.slice(0, 4))];
}
function recordTrade(stats, t, side, pnl = 0) {
  for (const b of buckets(stats, t)) {
    if (side === "buy") {
      b.buys++;
      continue;
    }
    b.sells++;
    b.pnl += pnl;
    if (pnl > 0) b.wins++;
    else if (pnl < 0) b.losses++;
  }
}
function recordEquity(stats, t, equity) {
  for (const b of buckets(stats, t)) {
    if (b.eqOpen == null) b.eqOpen = equity;
    b.eqClose = equity;
  }
}
function pruneDaily(stats, keep2 = 400) {
  const keys = Object.keys(stats.daily).sort();
  for (const k of keys.slice(0, Math.max(0, keys.length - keep2))) delete stats.daily[k];
}

// ../engine/sim.mjs
function newSim(cfg) {
  return { cash: cfg.start, positions: {}, closed: [], curve: [], lastCycleT: null, lastOps: [], cycles: 0 };
}
function simTotals(sim, bySym, cfg) {
  let openVal = 0, openCost = 0, unreal = 0;
  for (const sym of Object.keys(sim.positions)) {
    const p = sim.positions[sym];
    const a = bySym[sym];
    const px = a && a.price != null ? a.price : p.entry;
    openVal += px * p.qty;
    openCost += p.entry * p.qty;
    unreal += (px - p.entry) * p.qty;
  }
  const realized = sim.closed.reduce((s, t) => s + t.pnl, 0);
  const equity = sim.cash + openVal;
  return {
    cash: sim.cash,
    openVal,
    openCost,
    unreal,
    realized,
    equity,
    openCount: Object.keys(sim.positions).length,
    pnl: equity - cfg.start,
    pct: (equity / cfg.start - 1) * 100
  };
}
function simCycle(state, assets, now, cfg) {
  const sim = state.sim;
  const bySym = {};
  assets.forEach((a) => {
    bySym[a.sym] = a;
  });
  const th = cfg.threshold;
  const ops = [];
  for (const sym of Object.keys(sim.positions)) {
    const p = sim.positions[sym];
    const a = bySym[sym];
    if (!a || a.price == null) continue;
    if (a.sig.state === "buy" && a.sig.score >= th) continue;
    const proceeds = a.price * p.qty;
    const pnl = proceeds - p.entry * p.qty;
    sim.cash += proceeds;
    sim.closed.push({
      sym,
      name: p.name,
      cls: p.cls,
      entry: p.entry,
      exit: a.price,
      qty: p.qty,
      pnl,
      pct: (a.price / p.entry - 1) * 100,
      openT: p.openT,
      closeT: now
    });
    ops.push({ side: "sell", sym, name: p.name, cls: p.cls, ysym: a.ysym, price: a.price, pnl, pct: (a.price / p.entry - 1) * 100 });
    recordTrade(state.stats, now, "sell", pnl);
    delete sim.positions[sym];
  }
  if (sim.closed.length > 400) sim.closed = sim.closed.slice(-400);
  const buys = assets.filter((a) => a.sig.state === "buy" && a.sig.score >= th && a.price > 0 && !sim.positions[a.sym]).sort((x, y) => y.sig.score - x.sig.score);
  for (const a of buys) {
    if (Object.keys(sim.positions).length >= cfg.maxOpen) break;
    const budget = Math.min(cfg.perPos, sim.cash);
    if (budget < 50) break;
    sim.cash -= budget;
    sim.positions[a.sym] = { sym: a.sym, name: a.longName, cls: a.cls, ysym: a.ysym, entry: a.price, qty: budget / a.price, openT: now, score: a.sig.score };
    ops.push({ side: "buy", sym: a.sym, name: a.longName, cls: a.cls, ysym: a.ysym, price: a.price, pnl: null, pct: null });
    recordTrade(state.stats, now, "buy");
  }
  const t = simTotals(sim, bySym, cfg);
  const lastPt = sim.curve[sim.curve.length - 1];
  if (!lastPt || now - lastPt.t >= 24e4) sim.curve.push({ t: now, equity: t.equity });
  if (sim.curve.length > 300) sim.curve = sim.curve.slice(-300);
  sim.lastOps = ops.map((o) => ({ side: o.side, sym: o.sym, name: o.name, price: o.price, pnl: o.pnl, pct: o.pct }));
  sim.lastCycleT = now;
  sim.cycles++;
  return { ops, totals: t };
}

// ../engine/broker.mjs
var LIVE_PHRASE = "SI_USA_DENARO_REALE";
var URLS = { paper: "https://paper-api.alpaca.markets", live: "https://api.alpaca.markets" };
function brokerConfig(env) {
  const name = (env.BROKER || "").trim().toLowerCase();
  if (!name || name === "off") return { enabled: false, mode: "off" };
  if (name !== "alpaca") return { enabled: false, mode: "off", error: "Broker non supportato: " + name };
  if (!env.ALPACA_KEY || !env.ALPACA_SECRET) return { enabled: false, mode: "off", error: "Mancano i secret ALPACA_KEY / ALPACA_SECRET" };
  let mode = (env.BROKER_MODE || "paper").trim().toLowerCase();
  if (mode === "live") {
    if (env.LIVE_CONFIRM !== LIVE_PHRASE) return { enabled: false, mode: "off", error: "Modalit\xE0 reale richiesta ma LIVE_CONFIRM non \xE8 corretto: ordini bloccati" };
    if (!env.BROKER_PER_POS) return { enabled: false, mode: "off", error: "Modalit\xE0 reale: imposta BROKER_PER_POS (importo per posizione)" };
  } else mode = "paper";
  return {
    enabled: true,
    mode,
    base: URLS[mode],
    key: env.ALPACA_KEY,
    secret: env.ALPACA_SECRET,
    perPos: Number(env.BROKER_PER_POS || 1e3),
    maxOpen: Number(env.BROKER_MAX_OPEN || 10),
    lossLimitPct: Number(env.DAILY_LOSS_LIMIT_PCT || 3),
    kill: env.KILL_SWITCH === "1"
  };
}
async function api(cfg, method, path, body) {
  const r = await fetch(cfg.base + path, {
    method,
    signal: AbortSignal.timeout(2e4),
    headers: { "APCA-API-KEY-ID": cfg.key, "APCA-API-SECRET-KEY": cfg.secret, "Content-Type": "application/json", Accept: "application/json" },
    body: body ? JSON.stringify(body) : void 0
  });
  const txt = await r.text();
  let j = null;
  try {
    j = txt ? JSON.parse(txt) : null;
  } catch (e) {
  }
  if (!r.ok) {
    const err = new Error(method + " " + path.split("?")[0] + " \u2192 " + r.status + " " + (j && j.message || txt.slice(0, 120)));
    err.status = r.status;
    throw err;
  }
  return j;
}
function mapSymbol(m) {
  if (m.cls === "Crypto") return { order: m.sym + "/USD", pos: m.sym + "USD", crypto: true };
  if ((m.cls === "Azioni" || m.cls === "ETF") && /^[A-Z]{1,5}$/.test(m.ysym || "")) return { order: m.ysym, pos: m.ysym, crypto: false };
  return null;
}
var keep = (arr, n) => {
  if (arr.length > n) arr.length = n;
};
async function runBroker(cfg, state, meta, now) {
  const B = state.broker || (state.broker = {});
  B.orders = B.orders || [];
  B.errors = B.errors || [];
  B.managed = B.managed || {};
  B.tradable = B.tradable || {};
  B.stats = B.stats || newStats();
  B.mode = cfg.mode;
  B.enabled = cfg.enabled;
  B.config = cfg.enabled ? { perPos: cfg.perPos, maxOpen: cfg.maxOpen, lossLimitPct: cfg.lossLimitPct } : null;
  B.halted = null;
  B.lastRun = now;
  B.error = cfg.error || null;
  if (!cfg.enabled) return;
  const fail = (msg) => {
    B.errors.unshift({ t: now, msg });
    keep(B.errors, 20);
  };
  const logOrder = (o) => {
    B.orders.unshift(o);
    keep(B.orders, 60);
  };
  try {
    const acct = await api(cfg, "GET", "/v2/account");
    const eq = Number(acct.equity), last = Number(acct.last_equity);
    B.account = { equity: eq, lastEquity: last, cash: Number(acct.cash), status: acct.status, currency: acct.currency, t: now };
    recordEquity(B.stats, now, eq);
    if (acct.trading_blocked || acct.account_blocked) B.halted = "Account bloccato dal broker";
    if (last > 0 && (eq / last - 1) * 100 <= -cfg.lossLimitPct) B.halted = "Limite di perdita giornaliera (-" + cfg.lossLimitPct + "%) raggiunto: nuovi acquisti sospesi";
    if (cfg.kill) B.halted = "KILL_SWITCH attivo: nuovi acquisti sospesi";
    const clock = await api(cfg, "GET", "/v2/clock");
    B.marketOpen = !!clock.is_open;
    const positions = await api(cfg, "GET", "/v2/positions");
    const held = {};
    positions.forEach((p) => {
      held[p.symbol] = p;
    });
    B.positions = positions.map((p) => ({ symbol: p.symbol, qty: +p.qty, avg: +p.avg_entry_price, price: +p.current_price, pl: +p.unrealized_pl, plpc: +p.unrealized_plpc * 100 }));
    const desired = state.sim.positions;
    for (const sym of Object.keys(B.managed)) {
      if (desired[sym]) continue;
      const m = B.managed[sym].m;
      if (!held[m.pos]) {
        delete B.managed[sym];
        continue;
      }
      if (!m.crypto && !clock.is_open) continue;
      try {
        await api(cfg, "DELETE", "/v2/positions/" + encodeURIComponent(m.pos));
        logOrder({ t: now, side: "sell", sym, symbol: m.order, mode: cfg.mode, status: "inviato" });
        recordTrade(B.stats, now, "sell", 0);
        delete B.managed[sym];
      } catch (e) {
        fail("vendita " + sym + ": " + e.message);
      }
    }
    if (!B.halted) {
      let open = Object.keys(B.managed).length;
      for (const sym of Object.keys(desired)) {
        const p = desired[sym];
        if (B.managed[sym] || now - p.openT > 90 * 60 * 1e3) continue;
        const info = meta[sym];
        if (!info) continue;
        const m = mapSymbol(info);
        if (!m) continue;
        if (held[m.pos]) continue;
        if (!m.crypto && !clock.is_open) continue;
        if (open >= cfg.maxOpen) break;
        if (B.tradable[m.order] === void 0) {
          try {
            const a = await api(cfg, "GET", "/v2/assets/" + encodeURIComponent(m.order));
            B.tradable[m.order] = !!(a.tradable && a.status === "active");
          } catch (e) {
            B.tradable[m.order] = false;
          }
        }
        if (!B.tradable[m.order]) continue;
        try {
          const o = await api(cfg, "POST", "/v2/orders", {
            symbol: m.order,
            side: "buy",
            type: "market",
            notional: String(cfg.perPos),
            time_in_force: m.crypto ? "gtc" : "day",
            client_order_id: "mr-" + sym + "-" + p.openT
          });
          B.managed[sym] = { m, openT: p.openT, notional: cfg.perPos };
          logOrder({ t: now, side: "buy", sym, symbol: m.order, notional: cfg.perPos, mode: cfg.mode, id: o && o.id, status: o && o.status });
          recordTrade(B.stats, now, "buy");
          open++;
        } catch (e) {
          if (e.status === 422 && /client_order_id/.test(e.message)) B.managed[sym] = { m, openT: p.openT, notional: cfg.perPos };
          else fail("acquisto " + sym + ": " + e.message);
        }
      }
    }
  } catch (e) {
    B.error = e.message;
    fail(e.message);
  }
}

// ../engine/cycle.mjs
var num = (v, d) => v !== void 0 && v !== null && v !== "" && isFinite(Number(v)) ? Number(v) : d;
function cfgFromEnv(env) {
  return { start: num(env.SIM_START, 1e4), perPos: num(env.SIM_PER_POS, 1e3), maxOpen: num(env.SIM_MAX_OPEN, 10), threshold: num(env.THRESHOLD, 68), everySec: num(env.CYCLE_SEC, 300) };
}
function pushFeed(state, kind, title, meta, t) {
  state.feed.unshift({ kind, title, meta, t });
  if (state.feed.length > 60) state.feed.length = 60;
}
async function runCycleCore(state, env, opts = {}) {
  const now = opts.now || Date.now();
  const CFG = cfgFromEnv(env);
  if (!state || opts.reset) {
    state = { version: 1, startedAt: now, sim: newSim(CFG), stats: newStats(), feed: [], signals: [], health: { runs: 0, failed: 0 }, broker: {} };
    pushFeed(state, "info", "Simulazione avviata", "capitale " + CFG.start, now);
  }
  state.cfg = CFG;
  if (!opts.force && !opts.reset && state.sim.lastCycleT && now - state.sim.lastCycleT < 45e3) {
    return { state, skipped: true, log: "Ciclo gi\xE0 eseguito meno di 45 secondi fa: salto." };
  }
  const t0 = Date.now();
  const res = await collectAssets(opts.data, { universe: String(env.UNIVERSE || "").toLowerCase() });
  const h = state.health;
  h.runs = (h.runs || 0) + 1;
  h.lastRun = now;
  h.yahoo = res.okY === res.totY ? "OK" : res.okY ? "Parziale " + res.okY + "/" + res.totY : "Errore";
  h.crypto = res.okC ? "OK" : "Errore";
  h.assets = res.assets.length;
  h.errors = res.errors;
  if (!res.assets.length) {
    h.failed = (h.failed || 0) + 1;
    h.ok = false;
    return { state, changed: true, log: "Nessun dato di mercato ricevuto: " + res.errors.join(" | ") };
  }
  h.ok = true;
  const meta = {};
  res.assets.forEach((a) => {
    meta[a.sym] = { sym: a.sym, ysym: a.ysym, cls: a.cls };
  });
  const { ops, totals } = simCycle(state, res.assets, now, CFG);
  recordEquity(state.stats, now, totals.equity);
  pruneDaily(state.stats);
  if (ops.length) {
    const b = ops.filter((o) => o.side === "buy").length, s = ops.length - b;
    pushFeed(
      state,
      "info",
      "Ciclo " + state.sim.cycles + ": " + [b && b + " acquisti", s && s + " vendite"].filter(Boolean).join(" e "),
      "capitale " + totals.equity.toFixed(0) + " (" + (totals.pnl >= 0 ? "+" : "") + totals.pnl.toFixed(0) + ")",
      now
    );
  }
  state.signals = res.assets.filter((a) => a.sig.state === "buy").slice(0, 40).map((a) => ({ sym: a.sym, name: a.longName, cls: a.cls, price: a.price, score: a.sig.score }));
  state.totals = { equity: totals.equity, cash: totals.cash, realized: totals.realized, unreal: totals.unreal, pnl: totals.pnl, pct: totals.pct, open: totals.openCount, today: dayKey(now) };
  try {
    await runBroker(opts.brokerCfg || brokerConfig(env), state, meta, now);
  } catch (e) {
  }
  state.updatedAt = now;
  h.durationMs = Date.now() - t0;
  return { state, changed: true, log: "Ciclo " + state.sim.cycles + " \xB7 strumenti " + res.assets.length + " \xB7 operazioni " + ops.length + " \xB7 capitale " + totals.equity.toFixed(2) + " \xB7 broker " + (state.broker.mode || "off") };
}

// src/worker.src.js
var enc = new TextEncoder();
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
async function digest(s) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}
async function safeEqual(a, b) {
  const x = await digest(String(a)), y = await digest(String(b));
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}
var ready = null;
function init(env) {
  if (!ready) ready = env.DB.prepare("CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)").run().then(() => env.DB.prepare("CREATE TABLE IF NOT EXISTS fails (ip TEXT NOT NULL, t INTEGER NOT NULL)").run()).catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}
async function kvGet(env, k) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k = ?").bind(k).first();
  return r ? JSON.parse(r.v) : null;
}
async function kvSet(env, k, v) {
  await env.DB.prepare("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(k, JSON.stringify(v)).run();
}
async function authorize(req, env) {
  if (!env.DASH_USER || !env.DASH_PASS) return { status: 503, error: "Imposta i secret DASH_USER e DASH_PASS nel Worker." };
  const ip = req.headers.get("CF-Connecting-IP") || "?";
  const now = Date.now();
  const f = await env.DB.prepare("SELECT COUNT(*) AS c FROM fails WHERE ip = ? AND t > ?").bind(ip, now - 15 * 60 * 1e3).first();
  if (f && f.c >= 8) return { status: 429, error: "Troppi tentativi: riprova tra 15 minuti." };
  let u = "", p = "";
  const h = req.headers.get("Authorization") || "";
  if (h.startsWith("Basic ")) {
    try {
      const raw = new TextDecoder().decode(Uint8Array.from(atob(h.slice(6)), (c) => c.charCodeAt(0)));
      const i = raw.indexOf(":");
      u = raw.slice(0, i);
      p = raw.slice(i + 1);
    } catch (e) {
    }
  }
  const okU = await safeEqual(u.trim().toLowerCase(), String(env.DASH_USER).trim().toLowerCase());
  const okP = await safeEqual(p, env.DASH_PASS);
  if (okU && okP) return { ok: true };
  await env.DB.prepare("INSERT INTO fails (ip, t) VALUES (?, ?)").bind(ip, now).run();
  await env.DB.prepare("DELETE FROM fails WHERE t < ?").bind(now - 3600 * 1e3).run();
  await sleep(600);
  return { status: 401, error: "Credenziali non valide." };
}
async function tick(env, opts = {}) {
  await init(env);
  try {
    const prev = await kvGet(env, "state");
    const r = await runCycleCore(prev, { CYCLE_SEC: "60", UNIVERSE: "lite", ...env }, opts);
    if (r.changed) await kvSet(env, "state", r.state);
    if (r.changed) await env.DB.prepare("DELETE FROM kv WHERE k = 'error'").run();
    return r.log;
  } catch (e) {
    await kvSet(env, "error", { t: Date.now(), msg: String(e && e.message || e).slice(0, 300) });
    throw e;
  }
}
var worker_src_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      return new Response(dashboard_default, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "referrer-policy": "no-referrer" } });
    }
    if (url.pathname === "/api/state" || url.pathname === "/api/run") {
      try {
        await init(env);
      } catch (e) {
        return json({ error: "Database D1 non collegato: aggiungi il binding DB al Worker." }, 500);
      }
      const a = await authorize(req, env);
      if (!a.ok) return json({ error: a.error }, a.status);
      if (url.pathname === "/api/state" && req.method === "GET") {
        const st = await kvGet(env, "state");
        const err = await kvGet(env, "error");
        if (!st) return json({ empty: true, workerError: err });
        if (err && err.t > (st.updatedAt || 0)) st.workerError = err;
        return json(st);
      }
      if (url.pathname === "/api/run" && req.method === "POST") {
        try {
          const log = await tick(env, { force: true, reset: url.searchParams.get("reset") === "1" });
          return json({ ok: true, log });
        } catch (e) {
          return json({ error: String(e && e.message || e) }, 500);
        }
      }
      return json({ error: "Metodo non consentito" }, 405);
    }
    return new Response("Not found", { status: 404 });
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(tick(env).catch(() => {
    }));
  }
};
export {
  worker_src_default as default
};
