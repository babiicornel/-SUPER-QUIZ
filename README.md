# SUPER QUIZ 4.2 — Ripasso corretto

PWA per iPhone/iPad e browser moderni, compatibile con GitHub Pages.

## Archivio didattico
- **1.000 domande totali: 200 per ciascuna classe dalla 1ª alla 5ª primaria.**
- Ogni classe ha domande per tutte e sette le materie: Matematica, Scienze, Italiano, Geografia, Geometria, Inglese e Musica.
- Difficoltà selezionabile: facile, standard e sfida. Le domande generate sono assegnate a livelli e le operazioni matematiche rispettano limiti progressivi per classe.
- Per la 3ª primaria: moltiplicazioni con fattori piccoli, divisioni esatte e operazioni entro ordini di grandezza più adatti; eliminati i prodotti casuali con numeri a tre cifre per entrambi i fattori.

## Correzione 4.2 — Quaderno degli errori
- Le domande riproposte recuperano le **quattro alternative originali** dalla banca dati: etichette come “Riprova” o “Da ripassare” non possono più comparire tra le risposte.
- Migrazione automatica delle voci salvate con la 4.1: le alternative mancanti vengono recuperate dalla domanda originale.
- Ripasso di tutte le domande oppure di una singola domanda.
- Conteggio dei tentativi e delle risposte corrette consecutive.
- La domanda viene rimossa dal quaderno dopo **tre risposte corrette consecutive**; una risposta errata azzera la serie.
- Le sessioni di ripasso non alterano classifica, statistiche di partita o missioni.

## Funzioni didattiche
- Spiegazione immediata delle risposte corrette e feedback esteso per quelle errate.
- Quaderno degli errori locale: raccoglie le risposte sbagliate, consente il ripasso e la riprova.
- Sette materie, sette mondi, avatar, monete, negozio, missioni, modalità di gioco, effetti sonori e pronuncia inglese.
- Progressi e backup JSON restano sul dispositivo; nessun account o sincronizzazione cloud.

## Pubblicazione su GitHub Pages
1. Estrai lo ZIP.
2. Carica tutti gli 8 file nella cartella principale del repository `-SUPER-QUIZ`, sostituendo i file omonimi.
3. Attendi GitHub Pages e riapri il sito in Safari.
4. Se l'icona Home continua a mostrare la vecchia versione, chiudi la PWA e riapri il sito da Safari; il service worker usa una nuova cache `4.2`, che sostituisce quella precedente.

## Verifiche tecniche eseguite
- `node --check app.js` senza errori di sintassi.
- Verificato l'archivio: esattamente 1.000 domande, 200 per classe, ripartite 29/28 per materia.
- Verificata la generazione aritmetica per limiti progressivi e l'inserimento del quaderno degli errori.
- `node --check app.js` senza errori di sintassi.
- Test automatici del flusso di ripasso: migrazione record 4.1, quattro opzioni originali, riprova singola e multipla, reset della serie dopo errore e rimozione dopo tre corrette consecutive.
- Il collaudo finale su iPhone/iPad va completato dopo la pubblicazione.
