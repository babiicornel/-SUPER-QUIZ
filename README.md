# SUPER QUIZ 6.5 — aggiornamento e ampliamento editoriale

## Novità
- Corretta la dicitura della schermata iniziale: SUPER QUIZ 6.5.
- Aggiornati titolo della pagina, intestazione, manifest e cache del Service Worker alla versione 6.5.
- Aggiunti 60 quesiti editoriali candidati: uno per ciascuna combinazione di 12 materie e 5 classi.
- Dopo il filtro dei duplicati esatti, 49 quesiti risultano nuovi.
- Totale effettivo: **1.112 domande**, 12 materie e 5 classi.

## Distribuzione effettiva per materia
| Materia | Domande |
|---|---:|
| Matematica | 148 |
| Scienze | 100 |
| Italiano | 100 |
| Geografia | 102 |
| Geometria | 143 |
| Inglese | 87 |
| Musica | 88 |
| Storia | 70 |
| Tecnologia e informatica | 68 |
| Arte e immagine | 69 |
| Educazione fisica | 67 |
| Educazione civica | 70 |

## Protezione dei progressi
- Non sono state modificate le chiavi LocalStorage già usate dall'app.
- Profilo, monete, statistiche e Quaderno degli errori restano archiviati sul dispositivo come prima.
- Il cambio della cache PWA serve a far scaricare i nuovi file; non cancella i dati LocalStorage.
- La PWA non sincronizza automaticamente i progressi tra dispositivi: usa la funzione di esportazione backup già presente.

## Controlli eseguiti
- `node --check app.js`: sintassi JavaScript valida.
- Esecuzione del generatore delle domande: 1.112 domande, 12 materie e 5 classi.
- Controllo automatico: nessuna domanda senza testo/risposta/spiegazione, nessuna domanda con alternative duplicate o soluzione tra i distrattori.
- Controllo duplicati esatti per classe, materia e testo: zero duplicati.
- Integrità ZIP verificata.

**Limite del collaudo:** non è stato eseguito un test interattivo su iPhone/iPad. Dopo aver pubblicato i file su GitHub Pages, apri il sito in Safari e verifica schermata iniziale, selezione classe/materia, avvio quiz e progressi. Conserva prima una copia del repository.
