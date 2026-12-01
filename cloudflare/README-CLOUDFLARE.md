# Market Radar su Cloudflare

Un solo Worker fa tutto: serve il cruscotto con login, esegue il ciclo ogni minuto anche a computer spento e salva lo stato in un database D1. Nessun dato è pubblico: senza utente e password l'API risponde 401.

## Piano gratuito: versione ridotta
Il piano gratuito concede 10 ms di CPU a ogni esecuzione. Per rientrarci il Worker segue **57 strumenti** (30 azioni USA, 12 ETF, 3 indici/materie prime, 12 crypto) invece di 261. Sul mio computer un ciclo usa circa 5-9 ms (non ho potuto provarlo su Cloudflare), quindi il margine è stretto.
- Se il ciclo non parte o la card mostra un errore di CPU: aggiungi la variabile `UNIVERSE` = `mini` (circa 20 strumenti, circa 4 ms).
- `UNIVERSE` = `full` segue tutti gli strumenti ma richiede il piano a pagamento.

## Installazione dal sito di Cloudflare (nessun programma)
1. **Database**: Storage & databases → D1 → *Create database* → nome `market-radar-index-db`.
2. **Worker**: Workers & Pages → *Create* → *Create Worker* → nome `market-radar-index` → *Deploy*. Poi *Edit code*, cancella tutto, incolla il contenuto di `worker.js` e premi *Deploy*.
3. **Collega il database**: Worker → Settings → Bindings → *Add* → D1 database → Variable name `DB` → scegli `market-radar-index-db` → Deploy.
4. **Login**: Settings → Variables and secrets → *Add*, tipo **Secret**: `DASH_USER` (il tuo utente) e `DASH_PASS` (la tua password, una frase lunga) → Deploy.
5. **Ogni minuto**: Settings → Trigger events → *Add* → Cron Triggers → `* * * * *` (se preferisci meno richieste: `*/5 * * * *` e imposta la variabile `CYCLE_SEC=300`).
6. Apri l'indirizzo `https://market-radar-index.TUO-SUBDOMINIO.workers.dev`, entra con utente e password e premi **Aggiorna ora** per il primo ciclo.

## Broker (prima prova, poi reale)
Come nella versione GitHub: collegamento con Alpaca, solo azioni/ETF USA e crypto principali. In Settings → Variables and secrets:
- Secret: `ALPACA_KEY`, `ALPACA_SECRET`
- Variabili: `BROKER=alpaca`, `BROKER_MODE=paper`, `BROKER_PER_POS=1000`

Reale: chiavi live nei secret e `BROKER_MODE=live`, `LIVE_CONFIRM=SI_USA_DENARO_REALE`, `BROKER_PER_POS=<importo>`. Protezioni: `DAILY_LOSS_LIMIT_PCT` (default 3), `BROKER_MAX_OPEN` (default 10), `KILL_SWITCH=1` per bloccare i nuovi acquisti.

## Altre variabili (facoltative)
`THRESHOLD` (default 68), `SIM_START` (10000), `SIM_PER_POS` (1000), `SIM_MAX_OPEN` (10).

## Sicurezza
- Il login è verificato dal server (HTTP Basic su https), con confronto a tempo costante e blocco dopo 8 tentativi sbagliati in 15 minuti per IP.
- Usa una password lunga. Se la cambi basta aggiornare il secret: lo stato resta.
- Il pulsante **Azzera** riparte dal capitale iniziale.

## Limiti
- Con un ciclo al minuto i prezzi si aggiornano ogni minuto, ma i segnali si basano su candele giornaliere: aspettati più aggiornamenti, non necessariamente più puntate.
- Un ciclo al minuto sono circa 4 richieste a Yahoo/CoinGecko al minuto dallo stesso IP Cloudflare: il rischio che Yahoo risponda «troppe richieste» è più alto che a 5 minuti. La card mostra lo stato delle fonti.
- Yahoo può limitare le richieste dagli IP Cloudflare: la card mostra lo stato delle fonti.
- Il piano gratuito concede 50 chiamate esterne per esecuzione: un ciclo ne usa circa 4, più quelle del broker.
- Se usi la riga di comando: `wrangler.toml` è incluso; ricostruire il file con esbuild non serve, `worker.js` è già pronto.
