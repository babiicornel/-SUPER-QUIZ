# SUPER QUIZ 6.2 — Fase 2: correzioni e controllo qualità

Questa build prosegue dal progetto SUPER QUIZ 6.0 Fase 1. Mantiene l'app PWA e le funzioni esistenti, aggiornando la banca dati generata e correggendo alcuni difetti individuati nei controlli automatici.

## Modifiche
- Corrette le alternative delle domande di calcolo: le tre risposte errate generate non coincidono più con la soluzione e non si duplicano tra loro.
- Rivista la generazione delle domande di geometria: ora alterna perimetro e area di quadrati e rettangoli, con tracce numeriche differenti.
- Corretto il generatore di matematica per la prima classe, che in precedenza produceva meno quesiti unici del previsto.
- Il generatore di matematica e geometria evita di aggiungere due volte la stessa traccia nella stessa classe e materia.
- Aggiornati titolo, manifest e cache PWA alla versione 6.1.

## Conteggio effettivo
- 867 domande caricate nel codice.
- 12 materie e 5 classi.
- I cinque nuovi ambiti (Storia, Tecnologia e informatica, Arte e immagine, Educazione fisica, Educazione civica) hanno ancora 5 domande per classe ciascuno in questa fase.

Il conteggio è quello effettivamente ottenuto eseguendo il generatore JavaScript, non un obiettivo dichiarato. Questa build **non contiene ancora 18.000 domande**: l'ampliamento editoriale delle banche dati resta un'attività successiva e dovrà essere verificato per materia e classe.

## Controlli eseguiti
- `node --check app.js`: controllo sintattico JavaScript.
- Esecuzione del generatore in ambiente Node con `localStorage` simulato: 867 domande.
- Controllo automatico di ogni domanda: testo e spiegazione non vuoti, tre alternative, soluzione non presente tra le alternative errate e quattro opzioni distinte.
- Controllo dei duplicati esatti per classe, materia e testo.
- Integrità dell'archivio ZIP.

Non è stato eseguito un collaudo interattivo su iPhone/iPad. Prima di sostituire la versione pubblicata, conserva una copia di backup del repository e verifica l'app da Safari.


## Versione 6.2 — ampliamento editoriale
- Inseriti 125 nuovi quesiti editoriali candidati (5 per classe in ciascuna delle cinque materie); dopo il filtro dei duplicati esatti, 122 sono effettivamente nuovi.
- Ogni quesito contiene una risposta corretta, tre alternative e una spiegazione.
- Le domande sono inserite senza suffissi artificiali e senza duplicati esatti per classe e materia.
- Restano invariati i dati locali e le funzioni preesistenti; il collaudo su iPhone/iPad deve essere effettuato dopo la pubblicazione.

- Totale effettivo della banca dati: 989 domande (conteggio dopo il filtro dei duplicati).
