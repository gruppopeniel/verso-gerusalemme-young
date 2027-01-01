# Verso Gerusalemme Young

La versione per ragazzi del gioco biblico a squadre: un viaggio sulla mappa delle terre bibliche, tra prove, sigilli e scelte di percorso. Stesse regole di *Verso Gerusalemme*, domande più facili: qui Esperto corrisponde all'incirca al Semplice dell'altro gioco, mentre Semplice e Intermedio hanno prove nuove. I due giochi sono separati: ognuno ha i suoi salvataggi e la sua app.

## Giocare
Apri `index.html` in un browser: non serve installare nulla e funziona anche senza internet.
Servono un computer, un proiettore, un animatore e, per ogni squadra, i cartelli A/B/C/D (`cartelli.html`), un foglio e una penna. Per le missioni segrete si possono stampare le carte (`missioni.html`). «Come si gioca» spiega scopo e regole in sette pagine, con un turno di prova; durante la partita si riapre con il pulsante «?».

## Scopo
Raccogliere i sigilli della Bibbia (3, 4 o 6 secondo la durata), tornare a Gerusalemme e superare la prova finale. I punti contano solo a parità di sigilli o tra squadre arrivate insieme.

## Regole
0. **Si tira a sorte** chi comincia; le altre squadre seguono nell'ordine in cui sono state scritte.
1. **Viaggiate.** Da 2 a 6 squadre partono da Gerusalemme. A turno si va in una città vicina, oppure con una *marcia lunga* di due tappe (livello minimo Intermedio). Passare da Gerusalemme non costa una tappa.
2. **Superate la prova**, a livello Semplice ×1, Intermedio ×2 o Esperto ×3:

   | Prova | Punti di base |
   |---|---|
   | Chi sono? (5 indizi) | da 500 a 100 |
   | Metti in ordine | 200 |
   | L'intruso | 300, più 100 se si spiega il perché |
   | Risposta diretta | 400 |
   | Indovina il verso | 400 |

   **Indovina il verso:** il gioco racconta un versetto con parole sue e le squadre lo cercano nella Bibbia di carta. A Semplice e a Intermedio si conosce il capitolo (120 secondi), a Esperto solo il libro (150). Vale anche il versetto subito prima o subito dopo.

   **Cambia prova:** ogni squadra può farlo 5 volte in tutta la partita e ogni cambio dimezza i punti di quella prova (400, 200, 100…). Il sigillo resta in palio.

   In «Chi sono?», «Risposta diretta» e «Indovina il verso» la squadra di turno scrive la risposta su un foglio, coperta, **prima** di vedere le opzioni. Le quattro opzioni compaiono dopo e servono solo alle altre squadre.
3. **Rispondono anche gli altri.** Alzano il cartello prima della soluzione. Se la squadra di turno sbaglia, chi ha la risposta giusta guadagna 100 punti × livello.

   **Mostra le opzioni:** nella «Risposta diretta» (non nella prova finale) la squadra di turno può far comparire le opzioni, ma le domande diventano tre e ci si ferma al primo errore. Una giusta vale 100 punti di base, due 200, tutte e tre il punteggio pieno (400) e il sigillo. Al momento dell'errore, le altre squadre con la risposta giusta guadagnano come sempre. A serie iniziata non si può più cambiare prova.
4. **Raccogliete i sigilli**, uno per area della Bibbia. In una città già conquistata una volta il sigillo richiede almeno il livello Intermedio; dalla terza conquista serve Esperto.
5. **Tornate a Gerusalemme.** Con i sigilli necessari (3, 4 o 6) si affronta la prova finale, su un argomento scelto dalle altre squadre. Chi la supera vince, a giro completato. Se i giri finiscono prima, contano i sigilli e poi i punti.

## Sorprese lungo la strada
Le sorprese arrivano a caso tra un turno e l'altro, mai due volte di fila, e coinvolgono tutte le squadre. Nella preparazione si può scegliere di averne di più rare o nessuna. Ogni sorpresa vale 200 punti e chi la vince può usare di nuovo «Apri la Bibbia»; non dà sigilli.

- **Rispondono tutti:** una domanda, tutti alzano il cartello.
- **Corsa alla Bibbia:** vince chi trova e legge per primo il passo. Servono Bibbie di carta, una per squadra.
- **Senza parole:** la squadra ultima in classifica mima una scena. Vincono chi indovina e chi mima.
- **La catena:** una parola a testa, senza ripetizioni; chi si blocca esce.
- **Tutta la sala:** un elenco da completare insieme in 60 secondi; vincono tutti o nessuno.

L'animatore può sempre saltarla. Passi, scene, categorie ed elenchi si modificano in fondo a `js/questions.js`.

## Imprevisti di viaggio
Arrivano a caso all'inizio di un giro, durano un giro e valgono per tutte le squadre. Prima si sentono (pioggia, vento, onde), poi si vedono.

| Imprevisto | Che cosa cambia |
|---|---|
| Tempesta sul mare (Atti 27) | non si può andare a Tiro, Carmelo, Cesarea e Ioppe |
| Briganti sulla strada (Luca 10) | è chiusa la strada Gerusalemme–Gerico |
| Le acque si aprono (Esodo 14) | si raggiunge qualsiasi città, a qualsiasi livello |
| La stella (Matteo 2) | 200 punti in più a chi supera la prova nella città illuminata |
| Cadono le mura (Giosuè 6) | i sigilli si conquistano a qualsiasi livello |
| La manna (Esodo 16) | chi è ultimo recupera gli aiuti usati, oppure riceve 200 punti |

## Missione segreta
Dopo il sorteggio ogni squadra riceve una missione, con la carta stampata o sullo schermo mentre gli altri chiudono gli occhi. Il gioco controlla da solo se è compiuta: si svela all'arrivo e vale 500 punti. Si può togliere nella preparazione e rivedere dalle impostazioni.

## Arrivo
Chi supera la prova finale va alle porte di Gerusalemme: i suoi sigilli scattano come chiavi, le porte si aprono e la città fa festa («Salta» abbrevia la scena). Alla fine arrivano tutte le squadre, si svelano le missioni, si proclama chi vince e si ricorda il viaggio: la prova più difficile superata, chi ha aiutato con Barnaba, chi ha viaggiato di più e i passi da rileggere a casa.

## Aiuti
Una volta a partita: **Apri la Bibbia** (60 secondi di ricerca) e **Barnaba** (solo con almeno tre squadre: ci si allea con un'altra squadra e si dà una sola risposta, decisa insieme: se è giusta, punti pieni a entrambe e il sigillo a chi ne ha diritto; l'alleata non alza il cartello in quella prova).

I caratteri sono **grandi** se lo schermo è in orizzontale: ogni schermata usa la misura più grande che ci sta senza scorrere, per leggere bene anche su un telo. Si torna alla misura normale in **Impostazioni → Caratteri**.

## Gioco solitario

In **Nuova partita**, alla domanda «Chi gioca?», si sceglie **Solitario**: il gioco corregge le risposte, quindi non servono animatore, fogli né cartelli.

- In «Chi sono?» e «Indovina il verso» le quattro risposte compaiono solo quando si pensa di sapere; da lì niente altri indizi né cambi. La «Risposta diretta» è una serie di tre domande.
- I primi due sigilli si conquistano a qualsiasi livello, i due successivi almeno a Intermedio, gli ultimi a Esperto.
- Il viaggio è più lungo che a squadre. Prima della prova finale servono i sigilli e un certo numero di prove superate: Breve 3 sigilli e 6 prove in 12 giri, Media 4 e 8 in 16, Completa 6 e 12 in 24.
- Gli imprevisti sono pochi: in media uno ogni 4-5 turni (ogni 8 con «più rari»), con almeno due turni tranquilli in mezzo.
- Barnaba toglie due risposte sbagliate, una volta a partita. Le sorprese, che sono sfide tra squadre, non ci sono; imprevisti e missione sì.
- La prova finale è una serie di tre domande, tutte da indovinare. Il record di punti, uno per durata, resta nel browser.

Impostazioni, nomi, partita in corso e prove già uscite restano salvati solo nel browser usato.

## Lingue
Il gioco è in italiano e in inglese (*The Road to Jerusalem Young*). Si cambia in **Impostazioni → Lingua** o in fondo alla schermata iniziale, anche a partita iniziata: prove, punti e risposte restano gli stessi, cambiano solo i testi. Al primo avvio il gioco è in inglese se lo è il browser, altrimenti in italiano. Anche cartelli e missioni si stampano nella lingua scelta.

## Pubblicare online
Su GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.

## Modificare le prove
Sono tutte in `js/questions.js` (396 domande dirette, 108 «Chi sono?», 108 sequenze, 108 intrusi, 108 versetti da trovare), una per riga; i commenti spiegano il formato. La traduzione inglese è in `js/questions.en.js`: in ogni blocco la riga N traduce la riga N dello stesso blocco italiano, quindi chi aggiunge, toglie o sposta una prova deve farlo in entrambi i file. I testi delle regole sono in `js/game.js`, quelli delle schermate in `js/app.js` come `tr('italiano', 'inglese')`. Dopo una modifica: `node --test tests/*.test.js`.

## Mappe dei viaggi
Dopo la risposta, le prove «Metti in ordine» che raccontano un viaggio mostrano una mappa con le tappe numerate, sia a squadre sia in solitario. Sono in `js/journeys.js`, legate all'id della prova: se si spostano le domande in `js/questions.js`, un test avverte. Le coste vengono da Natural Earth (pubblico dominio); percorsi e fiumi sono indicativi.

## Testo biblico
Le prove sono originali e rimandano ai passi senza riportare versetti alla lettera. Le grafie dei nomi seguono la Nuova Riveduta 2006 (Absalom, Capernaum, Iairo, Beer-Sceba…), con due semplificazioni per i ragazzi: sempre «Abramo» e «Golia». In inglese nomi e numeri dei versetti seguono le Bibbie più diffuse (NIV, ESV).

La musica di sottofondo è originale (`js/music.js`): una danza nello spirito dei canti ebraici di festa come «L'shanah haba'ah birushalayim», di cui segue il ritmo delle parole ma non la melodia. All'arrivo la musica cambia. È tutto calcolato dal browser, suoni compresi. Nella preparazione e nelle impostazioni si sceglie che cosa sentire: musica e suoni, solo suoni, solo musica o silenzio. Il pulsante della nota toglie o rimette la musica, l'altoparlante spegne o riaccende tutto.

Quando si pubblica una modifica a stile o script conviene aumentare il numero `?v=` in `index.html` e `missioni.html`, così i browser caricano subito la versione nuova.

Caratteri IM Fell English, Alegreya e Permanent Marker (la scritta «Young»): licenze nella cartella `fonts`.

## Installare l'app

Il gioco si può installare su telefono, tablet e computer e, dopo la prima apertura, funziona anche senza internet.

- **Android, Chrome, Edge:** pulsante «Installa l'app» nella schermata iniziale (oppure dal menu del browser).
- **iPhone e iPad:** in Safari, Condividi → Aggiungi alla schermata Home.

Quando si pubblica una modifica, la versione nuova si scarica in sottofondo e compare alla successiva apertura. Chi cambia un file del gioco deve aggiornare `VERSION` in `sw.js`: `node --test tests/*.test.js` controlla e indica il valore giusto.
