# Verso Gerusalemme Young – scelte di progetto

**Perché:** la versione per ragazzi di «Verso Gerusalemme», un gioco biblico in presenza (proiettore, animatore, 2-6 squadre), pubblicabile online.

**Vincoli:** italiano e inglese; Riveduta 2020 come riferimento, senza citazioni letterali; canone di 66 libri; nessun tema che divide le chiese evangeliche; niente dadi né scommesse; nome e grafica originali; leggero, senza server.

**Difficoltà:** Esperto riprende le prove Semplice di «Verso Gerusalemme»; Semplice e Intermedio sono nuovi: parole di uso comune, storie e personaggi conosciuti, risposte sbagliate riconoscibili ma non ridicole. In «Indovina il verso» il capitolo è dato fino a Intermedio, il libro a Esperto.

**Due giochi, stesso indirizzo di base:** i salvataggi (`vgyoung.`) e la copia locale (`vg-young-`) hanno nomi diversi da quelli dell'altro gioco, così non si disturbano. Non cambiarli.

**Struttura:** `js/questions.js` contenuti, `js/game.js` regole pure e testate, `js/app.js` interfaccia, `img/mappa.webp` terreno; strade, città e pedine sono disegnate sopra in SVG.

**Equilibrio:** nelle simulazioni le partite durano da 10 a 40 turni circa, a seconda di squadre e durata.
