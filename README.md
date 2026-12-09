# SUPER QUIZ 6.7

## Novità
- Aggiornata l'edizione a SUPER QUIZ 6.7 nella schermata, nell'intestazione e nel manifest.
- Inseriti 60 quesiti originali candidati: uno per ciascuna combinazione di 12 materie e 5 classi. Dopo il filtro dei duplicati, 54 sono nuovi.
- Il database passa da 1.159 a **1.213 domande**.
- Aggiornata la cache PWA a `super-quiz-v19-super-quiz-67`.
- Conservate le chiavi LocalStorage esistenti: profilo, monete, statistiche e Quaderno degli errori.

## Distribuzione finale per materia

| Materia | Domande |
|---|---:|
| Matematica | 155 |
| Scienze | 109 |
| Italiano | 109 |
| Geografia | 108 |
| Geometria | 151 |
| Inglese | 95 |
| Musica | 97 |
| Storia | 79 |
| Tecnologia e informatica | 78 |
| Arte e immagine | 77 |
| Educazione fisica | 76 |
| Educazione civica | 79 |

## Conservazione dei progressi
Non sono state modificate le chiavi LocalStorage dell'app. Prima di pubblicare, esporta un backup JSON e conserva una copia della versione precedente.

## Controlli
Verificati sintassi JavaScript, 1.213 domande dopo deduplicazione, copertura delle cinque classi, tre distrattori distinti per domanda e assenza della risposta corretta tra i distrattori. Integrità ZIP verificata. Il collaudo interattivo su iPhone/iPad deve essere eseguito dopo la pubblicazione su GitHub Pages.
