import { CRYPTO } from "./universe.mjs";
export function buildFromYahoo(results, metaMap){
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
      sym: info[1], ysym: item.symbol, name: info[1] + " · " + info[2],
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

export function buildFromCrypto(list){
  const out = [];
  for(const c of list){
    const spark = (c.sparkline_in_7d && c.sparkline_in_7d.price) || [];
    const series = spark.filter(v => v != null && isFinite(v));
    if(!series.length) continue;
    const meta = CRYPTO.find(x => x[0] === c.id);
    const sym = meta ? meta[1] : (c.symbol || "").toUpperCase();
    out.push({
      sym, ysym: c.id, name: sym + " · " + (c.name || sym),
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

