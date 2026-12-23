# LieviCalc

**LieviCalc** è una web app responsive per calcolare gli impasti di **pizza, pizza in teglia, focaccia e pane**.

Disponibile come pagina statica, può essere aperta nel browser senza processo di build o installazione di dipendenze.

## Funzioni

- Calcolo automatico di farina, acqua, sale e olio.
- Supporto per mix di farine con percentuali personalizzabili.
- Indicazione stimata di forza W media e assorbimento del mix.
- Lievito fresco, lievito secco e lievito madre.
- Idratazione configurabile del lievito madre.
- Stima della dose di lievito in base alle ore di lievitazione e alla temperatura.
- Programmazione dell'orario di inizio e fine impasto.
- Guide dedicate per procedimento e cottura di pizza, teglia, focaccia e pane.
- Copia della ricetta negli appunti.
- Diario locale delle ultime ricette salvate.
- Manifest PWA e supporto offline tramite service worker.

## Avvio

Apri `index.html` direttamente nel browser oppure avvia un server locale dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

Poi visita:

```text
http://localhost:8000
```

Per usare correttamente il manifest e il service worker è consigliato avviare l'app tramite HTTP o HTTPS; il servizio non richiede un backend.

## Struttura

```text
.
├── index.html        # Interfaccia, logica di calcolo e guide
├── manifest.json     # Metadati PWA
├── service_worker.js # Cache offline
└── README.md
```

## Tecnologie

- HTML5
- CSS personalizzato con Tailwind CSS via CDN
- JavaScript vanilla
- Web Manifest
- Service Worker
- LocalStorage per il diario delle ricette

## Utilizzo

1. Seleziona il tipo di impasto: pizza, teglia, focaccia o pane.
2. Imposta numero e peso dei panetti o delle teglie.
3. Configura il mix di farine e le relative percentuali.
4. Inserisci idratazione, sale, olio e dati sul lievito.
5. Indica orari e temperatura per ottenere tempi e dosi calibrati.
6. Consulta il riepilogo ingredienti e la guida alla lavorazione.
7. Copia la ricetta o salvala nel Diario di Bordo.

Il Diario conserva fino a 20 ricette nel browser tramite `localStorage`.
