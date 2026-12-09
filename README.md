# SUPER QUIZ 6.9 — aggiornamento PWA

## Obiettivo
Questa versione è un aggiornamento tecnico per risolvere la permanenza della vecchia versione nella PWA installata tramite Microsoft Edge su Android.

## Modifiche
- Aggiornata l'edizione a 6.9.
- Cache PWA versionata: `super-quiz-v21-super-quiz-69`.
- Il Service Worker attende il completamento della precache, poi attiva subito la nuova versione.
- La nuova versione prende il controllo delle schede aperte e rimuove le vecchie cache `super-quiz-*`.
- La pagina controlla gli aggiornamenti del Service Worker all'apertura e ricarica una sola volta quando cambia il controller.
- Non vengono cancellati né rinominati dati o chiavi LocalStorage: profilo, monete, statistiche e Quaderno degli errori restano nello stesso archivio locale.
- Database invariato: 1.267 domande, 12 materie e 5 classi.

## Pubblicazione
1. Esporta un backup JSON prima dell'aggiornamento.
2. Sostituisci gli 8 file nella cartella principale del repository.
3. Attendi GitHub Pages.
4. Apri l'app installata dalla Home e attendi il caricamento della 6.9.
5. Se Edge non aggiorna al primo avvio, apri il sito in Edge e ricarica una volta; non cancellare i dati del browser e non disinstallare la PWA.

Il test finale deve essere effettuato sul dispositivo Android dopo la pubblicazione.
