# Pannello Pulsanti: verifica e migrazione futura

Implementazione sul ramo `work/farhome-panel`, con una prova su un singolo controller.
Nessuna release applicativa.

## Comportamento implementato

- Stanze dal registro HA, incluse stanze vuote, Senza stanza e Da associare.
- Controller individuati da configurazioni esistenti (incluse configurazioni Zigbee2MQTT
  in modalità comando), definizioni Zigbee2MQTT con azioni, o aggiunta manuale dal
  registro; nessuna deduzione dalla sola batteria. La discovery Zigbee2MQTT usa un
  breve debounce sui messaggi retained e una cache temporanea di 5 s per evitare
  attese ripetute. Le associazioni MQTT ambigue richiedono conferma. Un dispositivo
  reinserito non viene automaticamente associato a una vecchia configurazione fisica.
- Raggruppamento per produttore/modello, ordinamento locale dei nomi, una voce per
  controller e scelta esplicita fra più configurazioni. Durante il caricamento
  l’editor sospende la modifica. Se la lettura fallisce, ripristina la selezione
  e la configurazione precedente.
- Miniature del modello esatto dichiarato in Zigbee2MQTT o del blueprint associato,
  credito per origine e icona di riserva. Nessuna compatibilità dedotta dalla foto.
  Le immagini richiedono che il browser possa raggiungere il catalogo; percorsi
  locali `device_icons` non vengono esposti o copiati automaticamente.
- Gesti definiti dal blueprint, con moduli rapidi per entità light/fan/switch/scene/
  script e target d'area (`area_id`) per comandare tutte le luci o i dispositivi di una
  stanza con un singolo gesto. Capacità e servizi sono validati anche sul backend.
  La velocità è disponibile per un singolo ventilatore che la supporta e viene
  rimossa passando a una stanza. Un’entità unavailable conserva il suo identificatore.
  Per le entità `event.*`, il gesto viene elaborato quando cambia il timestamp
  dell’evento. Un aggiornamento dei soli attributi lascia invariato il gesto.
- Per una singola luce, **Accendi** e **Accendi / spegni** mostrano lo slider della
  luminosità, il campo **Transizione (s)** solo se supportato dalla lampadina, la
  temperatura del bianco entro i limiti della lampadina e la tavolozza
  RGB, in base alle capacità del dispositivo. **Usa valore predefinito** omette la
  luminosità; **Predefinita** omette la tonalità. Bianco e colore sono due modalità
  dello stesso parametro. L’anteprima si aggiorna sullo schermo mentre regoli i
  valori. **Salva gesti** registra le impostazioni per il prossimo utilizzo del pulsante.
- Configurazioni con `is_mismatch` mostrano un avviso dedicato e il pulsante
  **Allinea al blueprint** per riallineare i pulsanti al blueprint corrente senza
  passare all’editor legacy.
  Il salvataggio registra le firme della sorgente, delle condizioni e del rilascio
  dei gesti. Un reload trasferisce le sequenze solo se i gesti corrispondono in
  modo univoco. Se la corrispondenza è incerta, le sequenze restano consultabili
  e il controller non riceve eventi. Il riallineamento esplicito lascia il controller
  disattivato e viene rifiutato se eliminerebbe azioni configurate. In quel caso,
  ripristinare il blueprint precedente per esaminare le sequenze.
- Sequenze non completamente riconosciute restano avanzate e passano all’editor
  HA corrente. La sostituzione rapida è esplicita e riguarda un solo gesto.
  L’editor nuovo non invia azioni a luci, ventilatori o prese durante la configurazione.
- Salvataggi revisionati condivisi con l’editor originale, bozze conservate sugli
  errori, controllo delle modifiche non salvate e configurazioni nuove disabilitate.
  Dopo il salvataggio, **Attiva configurazione** verifica che blueprint e topic
  coincidano con quelli rilevati da Zigbee2MQTT. Per un’associazione incerta o una
  gestione esterna serve una conferma manuale. Un conflitto rilevato blocca anche
  l’attivazione confermata. Il controllo confronta le configurazioni Farhome attive,
  le automazioni esterne dichiarate e i trigger Home Assistant con topic MQTT
  letterale o riferimento diretto al dispositivo. Template e gestori esterni non
  dichiarati possono richiedere una verifica a parte. Farhome non disattiva automazioni.
  Se la configurazione non ha un’associazione verificata, il comando di
  attivazione dell’editor originale apre la configurazione specifica in Farhome.
  Se manca un dispositivo associato, apre la relativa scheda in **Da associare**.
- In **Associazione e attivazione**, **Cambia blueprint** riapre il catalogo e mostra
  le azioni da riconfigurare. Le azioni vengono trasferite solo quando sorgente e
  regole dei gesti corrispondono in modo univoco. Il cambio avviene nella bozza.
  Il salvataggio di un blueprint diverso disabilita la configurazione fino alla
  riattivazione esplicita.
- **Elimina configurazione** rimuove la scheda Farhome selezionata e i suoi gesti.
  La conferma mostra nome e ID, anche per le schede gestite esternamente.
- Il selettore di luci può creare un helper input_select dal pannello o riusarne
  uno esistente. In una bozza puoi collegarlo e assegnare i gesti prima di salvare
  e attivare il pulsante. **Crea e collega** crea l’helper nella categoria **Farhome**
  della schermata Helper di Home Assistant. Gli helper riusati conservano la propria
  categoria. **Salva gesti** registra il collegamento. La luce viene letta e validata
  all’esecuzione del gesto. Il passaggio alla luce successiva (`next`) include il
  feedback visivo a doppio toggle a 500 ms (accensione breve se spenta, micro-lampeggio
  se accesa). I click ravvicinati vengono messi in coda finché termina il lampeggio
  precedente. La coda si applica anche ai lampeggi Farhome già salvati. I selettori
  precedenti senza feedback conservano la loro modalità. Quando una
  configurazione viene sostituita, disabilitata, eliminata o ricaricata, i gesti
  in attesa vengono scartati. Il lampeggio Farhome già avviato ha fino a due
  secondi per terminare prima dell’arresto dello script.
- Elenco ordinato, luce attiva e iniziale distinti. «Applica elenco» è separato da
  «Salva gesti». Helper UI aggiornati tramite le API native persistenti; helper YAML
  leggibili e utilizzabili, elenco in sola lettura. La modifica di un elenco già
  collegato richiede una configurazione attiva e verificata. Il cambio dell’helper
  su una configurazione attiva la disabilita fino alla successiva attivazione.

Non è stato aggiunto un catalogo di hardware Farhome collaudato. I blueprint
ereditati rimangono disponibili; gli esempi sintetici HOBEIAN non dimostrano il
modello effettivo o gli eventi del dispositivo domestico.

## Ambiente e comandi di test

Backend verificato su Linux/WSL Debian con Python 3.14.2, Home Assistant 2026.11.0,
frontend HA 20261028.4 e paho-mqtt 2.1.0. Windows Python 3.13 non soddisfa i requisiti
di questa versione HA: usare Linux e un ambiente Python compatibile.

```sh
python3.14 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements-test.txt
python -m unittest discover -s tests -v
python -m compileall -q custom_components/switch_manager
```

Frontend verificato localmente con Node 26.13.0; CI usa Node 24. Nessun nuovo
framework UI. Installazione riproducibile dal lockfile:

```sh
cd frontend
npm ci
npm test
npx tsc --noEmit
npm run build
cd ..
python -m pip install -r requirements-browser-test.txt
python -m playwright install chromium
python tests/browser/legacy_revision.py
python tests/browser/farhome_panel.py
```

I test browser usano Chrome Beta su Windows quando disponibile; altrimenti
Playwright Chromium o l’eseguibile `FARHOME_BROWSER`. Importano il bundle reale e
simulano solo dati/trasporto HA. Il server è temporaneo e limitato a loopback.
Screenshot temporanei a 1440/390/320 px, temi chiaro/scuro. La CI esegue entrambe
le suite, compreso ricaricamento del vero Store HA e del helper input_select.
Il job Python usa Ubuntu 24.04, per cui GitHub Actions distribuisce Python 3.14.2,
e basa la cache su `requirements-test.txt`.
Il job frontend ricostruisce il pannello e fallisce se il bundle differisce
dal file JavaScript versionato, prima di eseguire le prove browser.

Prove locali: 78 test Python (su ambiente isolato WSL Debian con Python 3.14.2 e
HA 2026.11.0), 13 test Node, controllo TypeScript, build Rollup, due suite browser
e analisi statica `ruff` (0 errori). Le regressioni aggiunte verificano che il
cambio di destinatario conservi i parametri del gesto, che la conferma del
selettore sia disabilitata durante un salvataggio e si chiuda al cambio di gesto,
e che il riepilogo segua lo stato corrente dell’helper. I test coprono anche scritture fallite,
conflitti tra editor, metadati, indici, capacità, persistenza nativa, helper YAML,
dipendenze note, stato parziale, nomi lunghi/HTML e navigazione mobile. Il motore
Script HA viene provato con servizi simulati: nessun carico reale è comandato.

Il controllo npm ha portato picomatch alla versione corretta e aggiornato il plugin
Terser a 1.0.2. L’advisory [GHSA-gcqx-w48m-w2h4](https://github.com/advisories/GHSA-gcqx-w48m-w2h4)
su `deepmerge` 4.3.1 (dipendenza di build, non inclusa nel pannello runtime) è stato
ritirato il 16 novembre 2026.

## Limiti di consistenza e compatibilità

Gli editor Farhome e originale condividono un blocco e revisioni della configurazione.
Metadati e configurazione sono due Store: in caso di errore si compensa solo la
propria revisione dei metadati; un errore di compensazione è esplicito e non attiva
una nuova configurazione. Non è una transazione fra file resistente a ogni crash.

I due Store verificano la rilettura dopo la scrittura e rifiutano nuove scritture
quando Home Assistant passa in arresto. Per salvare o attivare un controller si
preparano i listener con le azioni sospese, poi si confermano i dati su disco.
Se la preparazione MQTT fallisce, le sottoscrizioni parziali vengono rimosse e
restano validi i dati precedenti. Il reload legge il catalogo prima di smontare i
listener. I singoli YAML invalidi vengono segnalati e scartati. Se il catalogo
non è leggibile, i controller già in esecuzione restano attivi. Dopo lo
scaricamento dell’integrazione il servizio reload non riavvia i controller.
Le chiamate utente a `reload` e `set_variables` richiedono un amministratore.
Le chiamate interne di Home Assistant senza utente restano disponibili.

Al primo avvio, per una configurazione storica senza firme e con la stessa
struttura del blueprint, viene mantenuto l’abbinamento esistente. Su questi
dati il primo avvio può riconoscere variazioni nel numero di pulsanti o gesti,
ma non un riordino avvenuto in precedenza a parità di struttura. Il successivo
salvataggio registra le firme. Un reload nello stesso processo può usare anche
le firme del blueprint già in memoria.

La collezione input_select usa il normale salvataggio differito HA. Il test verifica
persistenza dopo chiusura/ricaricamento, senza scrivere direttamente `.storage`.
Le sue API non offrono compare-and-swap verso editor esterni: Farhome controlla
revisioni prima e dopo, segnala un conflitto osservabile e non ripristina alla cieca
uno stato che potrebbe contenere modifiche altrui. Helper e gesti hanno bozze separate.
Un errore parziale richiede rilettura prima di riprovare.

I riferimenti alle automazioni sono quelli dichiarati, non una ricerca infallibile
di tutte le dipendenze indirette. Non è garantita l’esclusività dell’helper o del
controller. Le API della collezione e i componenti frontend HA devono essere
ricontrollati dopo aggiornamenti HA. Gli endpoint sono amministrativi.

## Procedura per una prova su un nuovo controller

1. Scegliere un solo controller e raccogliere modello, blueprint ed eventi reali.
2. Fare backup HA e copia recuperabile della configurazione/automazioni/helper.
3. Annotare lista, ordine, active/initial, passi, transizioni, mode, ritardi e feedback
   a due toggle di 500 ms; conservare separatamente doppio click e pressione prolungata.
4. Preparare la configurazione Farhome disabilitata e confrontare tutti i gesti.
5. Verificare e disattivare manualmente il vecchio gestore, poi attivare uno solo
   dei due. Non lasciare due gestori degli stessi eventi in parallelo.
6. Provare click/rotazioni/doppio/hold sul solo dispositivo autorizzato, includendo
   unavailable e riavvio/ricaricamento; verificare la persistenza della lista.
7. Se il comportamento diverge, disabilitare Farhome prima di ripristinare il vecchio
   gestore e i dati salvati. Annotare esito e stato effettivo.

Una prova pilota ha verificato click singolo e doppio click. Il dominio resta
`switch_manager`, condiviso con l’integrazione originale.

## Verifica su Home Assistant del 1° dicembre 2026

La revisione `95c1189` è stata installata su Home Assistant Core `2026.11.3`
dopo aver verificato una copia di ripristino del componente, degli archivi Farhome
e della configurazione degli helper. I 422 file del componente installato
corrispondono a Git. Dopo il riavvio Core è tornato in stato `RUNNING`, il bundle
servito aveva l’impronta prevista e l’API del pannello ha restituito la
configurazione attiva della manopola `ZG-101ZD` con il selettore di tre luci.

Sul dispositivo fisico un click singolo, ricevuto sui due topic Zigbee2MQTT, ha
avanzato il selettore una sola volta. Entrambi i toggle di feedback sono stati
osservati sulla luce appena selezionata, a circa 473 ms di distanza. Una rotazione
a sinistra ha ridotto la luminosità della stessa luce da 255 a 230 e una rotazione
a destra l’ha riportata a 255. Durante due cicli sullo stesso dispositivo, il
doppio click ha acceso le due luci osservate dell’area e la pressione prolungata
le ha spente. ColorIK, la luce attiva nel selettore, è rimasta accesa perché
appartiene a un’altra area. La luce chiamata Letto nell’area comandata dai due
gesti ha un identificatore distinto.

Home Assistant ha segnalato che l’accesso a `device_registry.devices.values()`
usato per l’inventario è deprecato, con rimozione annunciata per Core `2027.9.0`.
Il commit `0469742` itera direttamente il registro. Il minimo dichiarato in
`hacs.json` è Home Assistant Core `2026.11.0`, versione usata per la suite completa.
Il test registra un dispositivo reale nel `DeviceRegistry` e verifica che
`async_snapshot` lo esponga in `available_devices` senza quell’avviso. La prova
su VM 103 riguarda la revisione `95c1189`.

Il 1° dicembre il file corretto è stato copiato sulla VM 103 e la configurazione
ha superato `ha core check`. Core caricherà il modulo corretto al prossimo
riavvio ordinario.

La verifica HACS mantiene i controlli dell’integrazione. Il workflow esclude
`issues` e `topics`, requisiti del catalogo estranei all’uso previsto del fork.
