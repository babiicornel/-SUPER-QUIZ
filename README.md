# SUPER QUIZ 6.0 — Fase 1: consolidamento della banca dati

Questa build parte dal progetto SUPER QUIZ 5.0 e mantiene la struttura PWA, le schermate e le funzioni applicative esistenti.

## Intervento eseguito
- Aggiornato il branding a SUPER QUIZ 6.0.
- Eliminati i suffissi artificiali del tipo “(domanda 27)” che facevano apparire diversi quesiti identici.
- Le cinque nuove materie ora caricano soltanto i quesiti realmente presenti nell'archivio sorgente, senza moltiplicarli per 60 tramite contesti generici.
- Inserito un controllo di deduplicazione esatta per classe, materia e testo.
- Aggiornata la cache del service worker per forzare l'aggiornamento della PWA.

## Nota sulla banca dati
Questa è una build di consolidamento, non la banca dati finale da 18.000 domande. Il numero mostrato dall'app è calcolato sui quesiti effettivamente caricati. Non vengono dichiarate come distinte domande che differiscono soltanto per una parentesi o un numero progressivo.

## Funzioni
Il codice applicativo preesistente è mantenuto, compresi modalità di gioco, spiegazioni, progressi locali, classifica, avatar, negozio, missioni, mondi, backup/importazione e Quaderno degli errori. La persistenza locale usa le chiavi già presenti per non azzerare automaticamente i progressi.

## Pubblicazione GitHub Pages
1. Scarica e conserva una copia della versione 5.0.
2. Estrai tutti i file dello ZIP.
3. Carica i file nella radice del repository GitHub Pages, sostituendo quelli precedenti.
4. Attendi la pubblicazione.
5. Su iPhone/iPad chiudi e riapri la PWA. Se resta la vecchia versione, rimuovi la PWA dalla Home e aggiungila nuovamente da Safari dopo aver verificato il sito.

## Collaudo
Il pacchetto è stato sottoposto a controllo statico e verifica di integrità ZIP. È necessario completare il collaudo funzionale su Safari iOS/iPadOS, in particolare backup, importazione, progressi e Quaderno degli errori.
