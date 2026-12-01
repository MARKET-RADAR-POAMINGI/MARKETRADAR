# Market Radar · server sempre attivo su GitHub

Il tuo cruscotto (`docs/index.html`) resta uguale, ma la **simulazione ora gira sui server di GitHub ogni 5 minuti**, anche a computer spento.
Il cruscotto mostra **numero di puntate** e **profit giornaliero, mensile e annuale**, e può inoltrare gli ordini a un **broker esterno** (prima conto di prova, poi reale).

## Come funziona
- `.github/workflows/radar.yml` parte ogni 5 minuti (GitHub Actions), scarica i mercati, calcola i segnali (stesso motore dell'index), aggiorna la simulazione e salva lo stato in `state.json` sul branch `data`.
- `index.html` (GitHub Pages) legge quello stato e lo mostra nella card «Server sempre attivo».

## Attivazione (una volta sola, ~10 minuti)
1. Crea su GitHub un repository **pubblico** (es. `market-radar`) e carica **tutto il contenuto** di questa cartella, compresa `.github`.
2. **Settings → Actions → General → Workflow permissions** → *Read and write permissions* → Save.
3. **Settings → Pages** → Source: *Deploy from a branch* → Branch `main`, cartella `/ (root)` (va bene anche `/docs`: `index.html` è in entrambe) → Save. Dopo 1-2 minuti il cruscotto è su `https://UTENTE.github.io/NOME-REPO/` (non l'indirizzo github.com del repository, che mostra solo il README).
4. **Login privato (obbligatorio)**: Settings → Secrets and variables → Actions → *Secrets* → crea `DASH_USER` (il tuo utente) e `DASH_PASS` (la tua password). Senza questi due il workflow si ferma e non pubblica nulla.
5. **Actions → Market Radar server → Run workflow**: metti `force = 1` per il primo ciclo. Poi parte da solo ogni 5 minuti.
6. Apri la pagina: entra con `DASH_USER` e `DASH_PASS`. Il repository viene riconosciuto da solo; se apri il file in locale, il login chiede anche `utente/repo`.

Per ripartire da zero: Run workflow con `reset = 1`.

## Login privato
Lo stato (`state.enc.json` sul branch `data`) è cifrato con AES-256-GCM; la chiave deriva da utente + password (PBKDF2, 250.000 iterazioni). Il login del cruscotto consiste nel decifrarlo nel browser: senza le credenziali giuste non si legge nulla, nemmeno aprendo il file dal repository. La sessione resta nel browser solo finché la scheda è aperta; «Blocca» la chiude.
- Il file cifrato è pubblico, quindi chi lo scarica può provare password a tentativi offline: usa una frase lunga (4 parole o più).
- Se cambi `DASH_PASS`, il server non riesce più ad aprire lo stato esistente: lancia il workflow con `reset = 1` (si riparte da zero).
- Resta pubblico il codice della pagina (non contiene dati) e il fatto che il repository esiste.
- Non esiste recupero password.

## Broker (passare al reale)
Il collegamento è con **Alpaca** (azioni/ETF USA e crypto principali; indici, valute, futures e borse estere non sono negoziabili e restano solo simulati).

**1. Prova (consigliato per settimane)**
- Crea un conto *paper* su alpaca.markets e genera le chiavi paper.
- Repo → Settings → Secrets and variables → Actions:
  - *Secrets*: `ALPACA_KEY`, `ALPACA_SECRET`
  - *Variables*: `BROKER=alpaca`, `BROKER_MODE=paper`, `BROKER_PER_POS=1000`
- Dal ciclo successivo il cruscotto mostra badge **PAPER**, ordini e capitale del conto.

**2. Reale** (solo dopo aver verificato che il paper funzioni come ti aspetti)
- Verifica che Alpaca apra conti live per la tua residenza.
- Sostituisci i *Secrets* con le chiavi live e imposta le *Variables*:
  - `BROKER_MODE=live`
  - `BROKER_PER_POS=` importo reale per posizione (obbligatorio)
  - `LIVE_CONFIRM=SI_USA_DENARO_REALE` (senza questa frase esatta gli ordini restano bloccati)
- Protezioni: `DAILY_LOSS_LIMIT_PCT` (default 3: sospende i nuovi acquisti se il conto perde quel % nella giornata), `BROKER_MAX_OPEN` (default 10), `KILL_SWITCH=1` (blocca subito i nuovi acquisti; le posizioni già aperte si chiudono quando la simulazione le chiude).
- Il bot vende solo le posizioni che ha aperto lui; non tocca quelle che già hai nel conto.
- Le chiavi stanno solo nei Secrets, mai nel codice.

## Limiti da conoscere
- Su GitHub Actions il ciclo più frequente possibile è ogni 5 minuti. Per un ciclo al minuto usa la versione Cloudflare (cartella `cloudflare`).
- GitHub non garantisce l'orario esatto dei cron: i cicli possono slittare di alcuni minuti o saltare nei momenti di carico.
- Su repository pubblici GitHub disattiva i cron dopo 60 giorni senza attività: se succede basta riattivare il workflow dalla scheda Actions.
- Il repository è pubblico ma lo stato è cifrato (vedi «Login privato»); restano visibili codice e workflow.
- Yahoo e CoinGecko possono limitare le richieste dai server GitHub: la card mostra lo stato delle fonti; se i dati mancano il ciclo viene saltato.
- I segnali sono regole tecniche semplici: la simulazione non garantisce che in reale si guadagni. Il profit del conto broker è la variazione del capitale (include commissioni, slippage e movimenti di denaro).

## Test
`node test/offline.mjs` esegue il motore con dati e broker finti.
