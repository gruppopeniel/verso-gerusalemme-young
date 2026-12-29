// PROVE DI «VERSO GERUSALEMME YOUNG». Si possono correggere e aggiungere righe liberamente: la risposta giusta va sempre per prima,
// il gioco la mescola da solo. Dopo ogni modifica cambiate la stessa riga anche in questions.en.js e lanciate `node --test tests/`.
(root => {
const AREAS = [
  { name: 'Le origini', topic: 'Pentateuco e libri storici', icon: 'tree' },
  { name: 'Sapienza e profeti', topic: 'Libri poetici e profetici', icon: 'scroll' },
  { name: 'Gesù', topic: 'Vita e insegnamenti nei Vangeli', icon: 'boat' },
  { name: 'La chiesa', topic: 'Atti, lettere e Apocalisse', icon: 'flame' },
  { name: 'I testimoni', topic: 'Personaggi della Bibbia', icon: 'people' },
  { name: 'Luoghi e oggetti', topic: 'Luoghi, numeri e oggetti della Bibbia', icon: 'mount' }
];

// DOMANDE DIRETTE. Una per riga: domanda|giusta|sbagliata|sbagliata|sbagliata|riferimento|spiegazione
const DIRETTE = [
// Le origini
[
// Semplice
`Chi costruì l'arca?|Noè|Abramo|Mosè|Davide|Genesi 6:13-22|Ubbidì a Dio anche quando il diluvio non c'era ancora.
In quanti giorni Dio creò il cielo e la terra?|6|10|3|40|Esodo 20:11|Il settimo giorno Dio si riposò.
Come si chiamava il primo uomo?|Adamo|Noè|Abele|Abramo|1 Corinzi 15:45|Dio lo mise in un bellissimo giardino.
Come si chiamava la prima donna?|Eva|Sara|Maria|Rut|Genesi 3:20|Il suo nome è legato alla parola «vita».
Quale animale ingannò Eva?|Il serpente|Il leone|La volpe|Il lupo|Genesi 3:1-6|Le fece dubitare di quello che Dio aveva detto.
Chi guidò gli Israeliti fuori dall'Egitto?|Mosè|Davide|Noè|Samuele|Esodo 3:10|Dio lo chiamò mentre faceva il pastore.
Come si chiamava la torre che doveva arrivare fino al cielo?|Babele|Sion|Siloe|Gerico|Genesi 11:4-9|Dio confuse le lingue e la costruzione si fermò.
Quanti comandamenti furono scritti sulle tavole di pietra?|10|7|12|5|Esodo 34:28|Mosè li ricevette sul monte Sinai.
Per quanti giorni e notti piovve durante il diluvio?|40|7|12|100|Genesi 7:12|Noè e la sua famiglia erano al sicuro nell'arca.
Che cosa mandò Dio dal cielo per sfamare Israele nel deserto?|La manna|Il miele|I fichi|Il riso|Esodo 16:14-15, 31|Si raccoglieva ogni mattina, tranne il sabato.
Quale gigante fu sconfitto da Davide?|Golia|Sansone|Saul|Aman|1 Samuele 17:49-50|Davide si fidava di Dio, non della sua forza.
Che lavoro faceva Davide da ragazzo?|Il pastore|Il pescatore|Il falegname|Il soldato|1 Samuele 16:11; 17:34-35|Difendeva le pecore anche dai leoni e dagli orsi.
Quale uomo fortissimo non doveva tagliarsi i capelli?|Sansone|Gedeone|Samuele|Giosuè|Giudici 16:17|I capelli lunghi erano il segno della sua promessa a Dio.
Che cosa mangiarono Adamo ed Eva disubbidendo a Dio?|Il frutto di un albero|Un pane|Un pesce|Un agnello|Genesi 3:6|La Bibbia non dice che fosse una mela.
Le mura di quale città crollarono dopo che Israele le girò intorno?|Gerico|Betlemme|Ninive|Damasco|Giosuè 6:15-20|Il settimo giorno il popolo gridò e le mura caddero.
Numerosi come che cosa sarebbero stati i discendenti di Abramo?|Le stelle|Le montagne|I fiumi|Gli uccelli|Genesi 15:5|Dio gli fece guardare il cielo di notte.
Chi era il padre di Isacco?|Abramo|Mosè|Noè|Davide|Genesi 21:3|Dio gli aveva promesso quel figlio molto tempo prima.
Chi era il padre di Salomone?|Davide|Saul|Acab|Ezechia|2 Samuele 12:24|Tutti e due furono re d'Israele.
Quale popolo era schiavo in Egitto?|Israele|I Filistei|I Romani|I Babilonesi|Esodo 1:8-14|Il faraone lo costringeva a lavori molto duri.
Che cosa fece Dio il settimo giorno?|Si riposò|Creò i pesci|Creò la luna|Mandò la pioggia|Genesi 2:2|Per questo il settimo giorno è speciale.
Con che cosa Dio formò il primo uomo?|Con la polvere della terra|Con l'acqua|Con il legno|Con la pietra|Genesi 2:7|Poi soffiò in lui la vita.
Come si chiamava il giardino di Adamo ed Eva?|Eden|Getsemani|Carmelo|Canaan|Genesi 2:15|Adamo doveva coltivarlo e averne cura.`,
// Intermedio
`Quale fratello di Mosè parlò al suo posto?|Aaronne|Giosuè|Caleb|Giuseppe|Esodo 4:14-16|Mosè diceva di non saper parlare bene.
Quale figlio Abramo era pronto a offrire a Dio?|Isacco|Ismaele|Giacobbe|Esaù|Genesi 22:2, 11-13|Dio lo fermò e provvide un montone.
Quante furono le piaghe d'Egitto?|10|7|12|5|Esodo 7–12|Dopo l'ultima il faraone lasciò partire Israele.
Che cosa vide Giacobbe in sogno?|Una scala fino al cielo|Una nave|Un leone|Un carro di fuoco|Genesi 28:12|Degli angeli salivano e scendevano.
Quanti figli maschi ebbe Giacobbe?|12|7|10|3|Genesi 35:22-26|Da loro nacquero le tribù d'Israele.
Chi trovò il piccolo Mosè nel canestro?|La figlia del faraone|La regina di Seba|Rut|Raab|Esodo 2:5-6|Lo fece crescere come un figlio.
In che cosa si trasformò il bastone di Aaronne davanti al faraone?|In un serpente|In un albero|In una spada|In un pesce|Esodo 7:10-12|Poi inghiottì i bastoni dei maghi.
Quale festa ricorda l'uscita dall'Egitto?|La Pasqua|La Pentecoste|I Purim|Il capodanno|Esodo 12:26-27|I genitori dovevano spiegarla ai figli.
Che cosa misero gli Israeliti sulle porte la notte di Pasqua?|Il sangue dell'agnello|Dell'olio|Della farina|L'acqua del Nilo|Esodo 12:7, 13|Era il segno che proteggeva la casa.
Chi fu scelto da Dio come re al posto di Saul?|Davide|Gionatan|Salomone|Samuele|1 Samuele 16:1, 13|Dio guarda al cuore, non all'aspetto.
Che cosa uscì dalla roccia colpita da Mosè?|Acqua|Fuoco|Miele|Vino|Esodo 17:6|Il popolo aveva molta sete.
Quali uccelli mandò Dio per dare carne agli Israeliti?|Quaglie|Colombe|Corvi|Galline|Esodo 16:13|Arrivarono la sera e coprirono l'accampamento.
Chi guidò Israele dopo la morte di Mosè?|Giosuè|Aaronne|Samuele|Gedeone|Giosuè 1:1-2|Dio gli disse di essere forte e coraggioso.
Quale donna fu giudice d'Israele?|Debora|Ester|Rut|Dalila|Giudici 4:4-5|La gente andava da lei sotto una palma.
Chi costruì il primo tempio di Gerusalemme?|Salomone|Davide|Erode|Neemia|1 Re 6:1|Davide lo desiderava, ma lo fece suo figlio.
Dove la pietra di Davide colpì Golia?|Sulla fronte|Sul braccio|Sul piede|Sulla schiena|1 Samuele 17:49|Il gigante cadde con la faccia a terra.
Di quale popolo era Golia?|Dei Filistei|Degli Egiziani|Dei Moabiti|Dei Romani|1 Samuele 17:4|Erano nemici di Israele.
Quale uccello mandò Noè dopo il corvo?|Una colomba|Un'aquila|Un passero|Una quaglia|Genesi 8:7-8|Serviva a scoprire se la terra era asciutta.
Perché Sara rise quando sentì che avrebbe avuto un figlio?|Perché era troppo anziana|Perché aveva già dieci figli|Perché stava giocando|Perché non le piacevano i bambini|Genesi 18:11-14|Per Dio niente è troppo difficile.
Chi era la moglie di Isacco?|Rebecca|Sara|Rachele|Agar|Genesi 24:67|Un servo la incontrò vicino a un pozzo.
Da chi fu venduto Giuseppe?|Dai suoi fratelli|Da suo padre|Dal faraone|Dai Filistei|Genesi 37:27-28|Erano gelosi di lui.
Da chi corse il piccolo Samuele quando si sentì chiamare di notte?|Da Eli|Da Saul|Da Davide|Da Natan|1 Samuele 3:4-5|Ma era Dio che lo chiamava.`,
// Esperto
`Quanti anni aveva Abramo quando nacque Isacco?|100|75|90|120|Genesi 21:5|Dio mantenne la promessa quando umanamente sembrava impossibile.
Che cosa chiese Salomone a Dio a Gabaon?|Saggezza per governare|Grandi ricchezze|Una lunga vita|La vittoria sui nemici|1 Re 3:5-14|Dio gradì la richiesta e aggiunse anche ricchezza e gloria.
Quale fu la prima piaga d'Egitto?|L'acqua mutata in sangue|Le rane|La grandine|Le tenebre|Esodo 7:20|Le acque del Nilo furono colpite davanti al faraone.
Con quanti uomini Gedeone sconfisse i Madianiti?|300|100|1.000|3.000|Giudici 7:7|Dio ridusse l'esercito perché Israele non si vantasse della propria forza.
Chi fu il primo re d'Israele?|Saul|Davide|Salomone|Samuele|1 Samuele 10:24|Samuele lo presentò al popolo a Mispa.
Chi guidò la ricostruzione delle mura di Gerusalemme?|Neemia|Esdra|Zorobabele|Aggeo|Neemia 2:17-18|Neemia, coppiere del re di Persia, incoraggiò il popolo a ricostruire.
Come si chiamava la suocera di Rut?|Naomi|Orpa|Anna|Peninna|Rut 1:3-8|Rut scelse di restare con Naomi e di servire il suo Dio.
Quale profeta unse Davide come re?|Samuele|Natan|Elia|Gad|1 Samuele 16:13|Gli uomini guardano all'apparenza, ma Dio guarda al cuore.
Chi salì al cielo in un turbine?|Elia|Eliseo|Mosè|Isaia|2 Re 2:11|Un carro e dei cavalli di fuoco lo separarono da Eliseo.
Per quanti anni gli Israeliti mangiarono la manna?|40|7|12|70|Esodo 16:35|Dio provvide ogni giorno fino all'arrivo ai confini di Canaan.
Quale pianta ardeva senza consumarsi quando Dio parlò a Mosè?|Un pruno|Un cedro|Un olivo|Un fico|Esodo 3:2|Dio chiamò Mosè a liberare Israele dall'Egitto.
Quale animale parlò a Balaam?|Un'asina|Un serpente|Un bue|Un agnello|Numeri 22:28|L'asina aveva visto l'angelo del Signore sulla strada.
Che cosa diventò la moglie di Lot voltandosi indietro?|Una statua di sale|Una roccia|Cenere|Polvere|Genesi 19:26|Gli angeli avevano ordinato di non guardare indietro.
Quale figlio nacque ad Abramo da Agar?|Ismaele|Isacco|Esaù|Madian|Genesi 16:15|Abramo aveva ottantasei anni.
Per che cosa Esaù cedette la primogenitura?|Una minestra di lenticchie|Un agnello|Del vino|Dell'argento|Genesi 25:33-34|Così disprezzò il suo diritto di primogenito.
Chi guidò Israele attraverso il Giordano?|Giosuè|Mosè|Caleb|Gedeone|Giosuè 3:7-17|Le acque si fermarono davanti ai sacerdoti che portavano l'arca.
Dove fu deposto il canestro con il piccolo Mosè?|Tra le canne del Nilo|In una grotta|In un pozzo|Sotto una palma|Esodo 2:3|Lo trovò la figlia del faraone.
Quale donna scoprì il segreto della forza di Sansone?|Dalila|Iael|Raab|Debora|Giudici 16:18|I prìncipi dei Filistei le avevano promesso del denaro.
Quale regina mise alla prova la saggezza di Salomone?|La regina di Seba|Izebel|Atalia|Vasti|1 Re 10:1|Rimase senza fiato davanti alla saggezza e all'ordine della sua casa.
Quale idolo fu costruito mentre Mosè era sul monte?|Un vitello d'oro|Un serpente di bronzo|Una statua di Dagon|Un'aquila d'argento|Esodo 32:4|Fu fatto con gli orecchini d'oro del popolo.
Quale segno del patto diede Dio dopo il diluvio?|L'arco nella nuvola|Una stella|Una colonna di fuoco|Una pietra incisa|Genesi 9:13|Dio promise di non mandare più un diluvio a distruggere la terra.
Che cosa legò Raab alla finestra per farsi riconoscere?|Una cordicella rossa|Una lampada|Un velo bianco|Un ramo di palma|Giosuè 2:18|Grazie a quel segno la sua famiglia fu risparmiata.`
],
// Sapienza e profeti
[
// Semplice
`Quale profeta fu inghiottito da un grande pesce?|Giona|Elia|Isaia|Daniele|Giona 2|Era scappato invece di ubbidire a Dio.
Chi fu gettato nella fossa dei leoni?|Daniele|Giona|Davide|Geremia|Daniele 6:16|Dio lo protesse per tutta la notte.
Quanti giorni rimase Giona nel pesce?|3|7|1|40|Matteo 12:40|Gesù ricordò questa storia parlando della sua risurrezione.
Chi chiuse la bocca ai leoni per salvare Daniele?|Un angelo di Dio|Il re|Un pastore|I soldati|Daniele 6:22-23|Daniele uscì senza nemmeno un graffio.
Quale libro della Bibbia è pieno di canti e preghiere?|Salmi|Genesi|Numeri|Atti|Salmo 150:6|Si possono leggere quando si è felici o tristi.
Quale re scrisse molti salmi?|Davide|Saul|Erode|Acab|2 Samuele 23:1|Sapeva suonare la cetra.
Quanti amici di Daniele furono gettati nella fornace?|3|1|7|12|Daniele 3:23|Non vollero adorare una statua.
Che cosa accadde ai tre giovani nella fornace?|Non si bruciarono|Si addormentarono|Scapparono da una finestra|Furono salvati dalla pioggia|Daniele 3:27|Non avevano addosso nemmeno l'odore del fuoco.
Dove il Signore, come un buon pastore, fa riposare le pecore nel Salmo 23?|In verdi pascoli|Su un'alta torre|In una barca|In una grotta|Salmo 23:2|Il salmo dice che Dio si prende cura di noi.
Come tornò Giona sulla terraferma?|Il pesce lo rigettò sulla spiaggia|A nuoto|Su una zattera|Lo salvarono i marinai|Giona 2|Poi Dio lo mandò di nuovo a Ninive.
Quale uomo perse tutto ma continuò ad adorare Dio?|Giobbe|Acab|Lot|Erode|Giobbe 1:20-22|Alla fine Dio lo benedisse di nuovo.
A che cosa è paragonata la parola di Dio nel Salmo 119?|A una lampada|A una spada|A una montagna|A un fiume|Salmo 119:105|Ci aiuta a capire dove andare.
Chi ha fatto il cielo e la terra, secondo il Salmo 121?|Il Signore|Gli angeli|Un re|Mosè|Salmo 121:2|È lui che ci aiuta.
Che cosa raccontano i cieli, secondo il Salmo 19?|La gloria di Dio|La storia dei re|Il tempo di domani|I nomi degli angeli|Salmo 19:1|Guardando il cielo capiamo quanto è grande Dio.
Quale libro raccoglie consigli brevi per vivere con saggezza?|Proverbi|Esodo|Atti|Rut|Proverbi 1:1-4|Molti consigli sono di Salomone.
Che cosa fa un profeta?|Annuncia la parola di Dio|Comanda un esercito|Vende stoffe|Costruisce navi|Geremia 1:7|Geremia fu chiamato quando era molto giovane.
Perché Daniele fu gettato nella fossa dei leoni?|Perché pregava Dio|Perché aveva rubato|Perché era scappato|Perché aveva perso una guerra|Daniele 6:10-16|Continuò a pregare anche quando era vietato.
Che cosa faceva Giona mentre la nave era nella tempesta?|Dormiva|Pescava|Remava|Cantava|Giona 1:5-6|Il capitano andò a svegliarlo.
Quale di questi nomi dà Isaia al bambino promesso?|Principe della pace|Re dei mari|Signore dei leoni|Capo delle stelle|Isaia 9|I cristiani riconoscono Gesù in questa promessa.
Bianchi come che cosa diventeranno i nostri peccati, secondo Isaia?|Come la neve|Come il latte|Come le nuvole|Come i gigli|Isaia 1:18|Dio sa perdonare completamente.
Con quale animale abiterà in pace il lupo, secondo Isaia?|Con l'agnello|Con l'aquila|Con l'asino|Con il cavallo|Isaia 11:6|È un'immagine del mondo in pace che Dio promette.
Che cosa ci invitano a fare molti salmi?|Cantare al Signore|Costruire navi|Contare le stelle|Scavare pozzi|Salmo 95:1|Si può lodare Dio anche con gli strumenti.`,
// Intermedio
`In quale città lontana fu portato Daniele da ragazzo?|Babilonia|Roma|Atene|Damasco|Daniele 1:1-6|Anche lì rimase fedele a Dio.
Come si chiamavano i tre giovani nella fornace?|Sadrac, Mesac e Abed-Nego|Sem, Cam e Iafet|Pietro, Giacomo e Giovanni|Saul, Davide e Salomone|Daniele 3:16|Erano amici di Daniele.
Che cosa fecero gli abitanti di Ninive dopo aver ascoltato Giona?|Digiunarono e cambiarono vita|Cacciarono Giona|Scapparono|Costruirono una torre|Giona 3:5-10|Dio li perdonò.
Che cosa vollero mangiare Daniele e i suoi amici al posto dei cibi del re?|Legumi|Pesce|Carne|Dolci|Daniele 1:12-15|Dopo dieci giorni stavano meglio di tutti.
Che cosa scrisse sulla parete durante il banchetto di Baldassar?|Una mano|Una spada|Un angelo con le ali|Un corvo|Daniele 5:5|Solo Daniele seppe spiegare quelle parole.
Chi fece crescere una pianta per dare ombra a Giona?|Dio|I marinai|Il re di Ninive|Un contadino|Giona 4:6|Con quella pianta Dio gli insegnò la misericordia.
Che cosa rovinò la pianta di Giona?|Un verme|La grandine|Un leone|Il fuoco|Giona 4:7|La pianta si seccò e Giona si arrabbiò.
Quante volte più calda del solito fu accesa la fornace?|7|2|3|10|Daniele 3:19|Nemmeno così il fuoco fece male ai tre amici.
Quale profeta disse a Dio che era pronto a essere mandato?|Isaia|Giona|Elia|Amos|Isaia 6:8|Aveva appena visto il Signore sul suo trono.
Quale profeta pensava di essere troppo giovane per parlare?|Geremia|Isaia|Ezechiele|Osea|Geremia 1:6-8|Dio gli promise di stare con lui.
Secondo Isaia, chi spera nel Signore vola come quale uccello?|L'aquila|La colomba|Il corvo|Il passero|Isaia 40:31|Dio dà nuove forze a chi è stanco.
Secondo i Proverbi, che cosa calma la rabbia?|Una risposta dolce|Un grido|Una corsa|Un lungo viaggio|Proverbi 15:1|Le parole dure, invece, la fanno crescere.
Come finisce la storia di Giobbe?|Dio lo benedice di nuovo|Va a vivere in Egitto|Diventa re|Parte su una nave|Giobbe 42:10-12|Giobbe pregò anche per i suoi amici.
Nel Salmo 1, a che cosa somiglia chi ama la parola di Dio?|A un albero vicino all'acqua|A una casa di pietra|A un leone|A una nuvola|Salmo 1:2-3|Le sue foglie non appassiscono.
In quale salmo il Signore è un pastore che guida e protegge?|23|1|119|150|Salmo 23:1-4|È uno dei salmi più conosciuti.
Di che materiale era la grande statua innalzata da Nabucodonosor?|D'oro|Di legno|Di pietra|Di ferro|Daniele 3:1|Era alta sessanta cubiti, quasi trenta metri.
Che cosa fecero i marinai per calmare la tempesta?|Gettarono Giona in mare|Tagliarono l'albero della nave|Accesero un fuoco|Suonarono le trombe|Giona 1:12-15|Fu Giona stesso a dirlo.
Quale nome dato a Gesù significa «Dio con noi»?|Emmanuele|Messia|Rabbì|Nazareno|Isaia 7:14; Matteo 1:23|Isaia lo annunciò molti secoli prima.
Che cosa vale più dell'oro, secondo i Proverbi?|La saggezza|La forza|La bellezza|La velocità|Proverbi 16:16|La saggezza ci aiuta a scegliere bene.
Quale cuore promette Dio al posto di quello di pietra?|Un cuore di carne|Un cuore d'oro|Un cuore di legno|Un cuore di ferro|Ezechiele 36:26|Vuol dire un cuore vivo, capace di amare.
Quanti salmi ci sono nella Bibbia?|150|100|66|40|Salmo 150|È il libro con più capitoli.
Qual è l'ultimo libro dell'Antico Testamento?|Malachia|Daniele|Salmi|Giona|Malachia 1:1|Subito dopo comincia il Vangelo di Matteo.`,
// Esperto
`Quale profeta vide una valle piena di ossa secche?|Ezechiele|Daniele|Geremia|Zaccaria|Ezechiele 37:1-10|Dio mostrò di poter ridare vita al suo popolo.
Verso quale città cercò di fuggire Giona?|Tarsis|Tiro|Cesarea|Damasco|Giona 1:3|Giona andò nella direzione opposta a Ninive, ma Dio lo raggiunse.
Chi interpretò il sogno della grande statua di Nabucodonosor?|Daniele|Geremia|Esdra|Mardocheo|Daniele 2:26-45|Daniele diede gloria a Dio, che rivela i segreti.
Quale profeta indicò Betlemme come luogo d'origine del futuro dominatore?|Michea|Gioele|Amos|Abacuc|Michea 5:1-2; Matteo 2:5-6|La profezia è ricordata nel racconto della nascita di Gesù.
Quale libro si apre proclamando che tutto è vanità?|Ecclesiaste|Proverbi|Giobbe|Lamentazioni|Ecclesiaste 1:2|Il libro si conclude invitando a temere Dio e osservare i suoi comandamenti.
Quale profeta sposò Gomer?|Osea|Amos|Gioele|Naum|Osea 1:2-3|La sua storia familiare illustra l'amore fedele di Dio per Israele.
Quale profeta fu calato in una cisterna piena di fango?|Geremia|Isaia|Ezechiele|Michea|Geremia 38:6|Soffrì perché annunciava fedelmente la parola di Dio.
Che cosa toccò le labbra di Isaia nella sua visione?|Un carbone ardente|Dell'olio|Dell'acqua|Un rotolo|Isaia 6:6-7|Dopo essere stato purificato, Isaia rispose alla chiamata di Dio.
Qual è il salmo più lungo?|119|23|100|150|Salmo 119|Ha 176 versetti ed è dedicato alla parola di Dio.
Le parole di quale profeta citò Pietro il giorno di Pentecoste?|Gioele|Malachia|Aggeo|Giona|Atti 2:16-17; Gioele 2:28-32|Gioele aveva annunciato che Dio avrebbe sparso il suo Spirito.
A chi è paragonato il Signore nel Salmo 23?|A un pastore|A un vasaio|A un guerriero|A un giudice|Salmo 23:1|È il salmo che parla di verdeggianti pascoli e acque calme.
Quanti amici vennero a consolare Giobbe all'inizio?|3|4|2|7|Giobbe 2:11|Erano Elifaz, Bildad e Zofar.
Quale profeta fu mandato nella casa di un vasaio?|Geremia|Isaia|Ezechiele|Amos|Geremia 18:1-4|Il vasaio rifaceva il vaso riuscito male.
Quale animale è proposto come esempio al pigro?|La formica|L'ape|La cicogna|Il ragno|Proverbi 6:6|D'estate si procura il cibo senza avere capi.
Quante volte al giorno pregava Daniele?|3|7|1|5|Daniele 6:10|Teneva le finestre aperte verso Gerusalemme.
Qual è il principio della saggezza secondo i Proverbi?|Il timore del Signore|L'esperienza|Lo studio|Il silenzio|Proverbi 9:10|È un tema che attraversa tutto il libro.
In quale città Giona doveva predicare?|Ninive|Babilonia|Tiro|Damasco|Giona 1:2|Era una grande città degli Assiri.
Quante persone vide il re nella fornace ardente?|4|3|5|2|Daniele 3:25|Ne erano state gettate tre: Sadrac, Mesac e Abed-Nego.
Quale profeta annunciò la nascita di Emmanuele?|Isaia|Michea|Geremia|Osea|Isaia 7:14; Matteo 1:22-23|Matteo spiega che il nome significa «Dio con noi».
Quale figlio di Davide è nominato nel primo versetto dei Proverbi?|Salomone|Absalom|Adonia|Natan|Proverbi 1:1|Il libro raccoglie anche parole di altri saggi.
Quale re, a malincuore, fece gettare Daniele nella fossa dei leoni?|Dario|Ciro|Nabucodonosor|Baldassar|Daniele 6:14-16|Passò la notte in digiuno e all'alba corse alla fossa.
Con che cosa si grattava Giobbe seduto nella cenere?|Un coccio|Una pietra|Un ramo|Un osso|Giobbe 2:8|Era coperto di ulcere dalla testa ai piedi.`
],
// Gesù
[
// Semplice
`In quale città nacque Gesù?|Betlemme|Nazaret|Gerusalemme|Roma|Matteo 2:1|Era la città del re Davide.
Come si chiamava la madre di Gesù?|Maria|Elisabetta|Marta|Anna|Luca 1:30-31|Disse di sì a quello che Dio le chiedeva.
Chi era il marito di Maria?|Giuseppe|Zaccaria|Pietro|Erode|Matteo 1:20|Un angelo gli parlò in sogno.
Quanti erano gli apostoli scelti da Gesù?|12|10|7|3|Matteo 10:2|Li mandò ad annunciare il regno di Dio.
Che cosa guidò i magi fino a Gesù?|Una stella|La luna|Un fiume|Un arcobaleno|Matteo 2:9-10|Quando la videro furono pieni di gioia.
Chi battezzò Gesù?|Giovanni il battista|Pietro|Paolo|Matteo|Matteo 3:13-16|All'inizio non si sentiva degno di farlo.
In quale fiume fu battezzato Gesù?|Giordano|Nilo|Tevere|Eufrate|Marco 1:9-10|Lo Spirito scese su di lui come una colomba.
Chi annunciò a Maria la nascita di Gesù?|L'angelo Gabriele|Un pastore|Un re|Mosè|Luca 1:26-31|La prima cosa che le disse fu di non avere paura.
Dove fu messo Gesù appena nato?|In una mangiatoia|In un canestro|In un palazzo|In una barca|Luca 2:7|Non c'era posto nell'albergo.
A chi diedero gli angeli la notizia della nascita di Gesù?|Ai pastori|Ai soldati|Ai pescatori|Ai re|Luca 2:8-11|Erano nei campi e facevano la guardia alle pecore.
Che lavoro facevano Pietro e Andrea?|I pescatori|I pastori|I falegnami|I medici|Matteo 4:18-19|Gesù li chiamò a diventare pescatori di uomini.
In quale giorno dopo la sua morte risuscitò Gesù?|Il terzo|Il settimo|Il decimo|Il quarantesimo|1 Corinzi 15:4|Lo ricordiamo ogni anno a Pasqua.
Su che cosa morì Gesù?|Su una croce|Su una nave|Su una torre|Su un carro|Giovanni 19:17-18|Diede la sua vita per noi.
Quale preghiera insegnò Gesù ai discepoli?|Il Padre nostro|Il Salmo 23|Il cantico di Mosè|Il cantico di Maria|Matteo 6:9-13|Possiamo parlare con Dio come con un padre.
Che cosa fece Gesù quando la tempesta spaventò i discepoli?|Calmò il vento e il mare|Remò fino a riva|Accese un fuoco|Chiamò altri pescatori|Marco 4:39|Bastò la sua parola.
Dove costruì la casa l'uomo saggio della parabola?|Sulla roccia|Sulla sabbia|Sull'erba|Sull'acqua|Matteo 7:24|È saggio chi ascolta Gesù e fa ciò che dice.
Quante pecore perse andò a cercare il pastore della parabola?|1|10|50|99|Luca 15:4|Per Dio ognuno di noi è importante.
Che cosa disse Gesù a proposito dei bambini?|Di lasciarli andare da lui|Di mandarli a casa|Di farli tacere|Di farli lavorare|Marco 10:14-16|Poi li prese in braccio e li benedisse.
Quale discepolo tradì Gesù?|Giuda Iscariota|Pietro|Giovanni|Tommaso|Matteo 26:14-16|Lo fece per del denaro.
Quale animale cavalcò Gesù entrando a Gerusalemme?|Un asino|Un cavallo|Un cammello|Un bue|Matteo 21:5-7|Era un re umile e pacifico.
Che cosa misero i soldati sulla testa di Gesù?|Una corona di spine|Una corona d'oro|Un elmo|Un velo bianco|Matteo 27:29|Lo prendevano in giro chiamandolo re.
Come trovarono la tomba di Gesù le donne, la domenica mattina?|Vuota|Chiusa|Piena d'acqua|Piena di fiori|Luca 24:2-6|Gesù era risorto!`,
// Intermedio
`Quali doni portarono i magi a Gesù?|Oro, incenso e mirra|Argento, olio e grano|Pane, vino e miele|Perle, seta e sale|Matteo 2:11|Erano doni preziosi, adatti a un re.
Quanti anni aveva Gesù quando rimase nel tempio ad ascoltare i maestri?|12|8|15|30|Luca 2:42-46|Maria e Giuseppe lo cercarono per tre giorni.
Quale animale cantò dopo che Pietro negò di conoscere Gesù?|Un gallo|Un corvo|Un passero|Una colomba|Matteo 26:74-75|Pietro pianse, ma Gesù lo perdonò.
Che lavoro faceva Giuseppe, il marito di Maria?|Il falegname|Il pescatore|Il pastore|L'esattore|Matteo 13:55; Marco 6:3|Anche Gesù imparò quel mestiere.
Con quale nome si presentò Gesù dopo aver sfamato la folla?|Il pane della vita|Il re dei mari|Il figlio di Mosè|Il nuovo Noè|Giovanni 6:35|Voleva dire che lui sazia il nostro cuore.
Che cosa fece Gesù per Bartimeo?|Gli ridiede la vista|Lo fece camminare|Lo risuscitò|Gli guarì una mano|Marco 10:46-52|Bartimeo cominciò subito a seguirlo.
Quanti lebbrosi guarì Gesù tutti insieme?|10|1|3|7|Luca 17:12-15|Uno solo tornò a ringraziare.
Da dove calarono il paralitico i suoi amici?|Dal tetto|Dalla finestra|Dalle mura|Da un albero|Marco 2:4|C'era troppa folla davanti alla porta.
Chi aiutò l'uomo ferito nella parabola di Gesù?|Un Samaritano|Un sacerdote|Un Levita|Un soldato|Luca 10:33-34|Il prossimo è chiunque ha bisogno di noi.
Quali animali pascolava il figlio che aveva sprecato tutto?|Maiali|Pecore|Cammelli|Buoi|Luca 15:15-16|Aveva così fame da invidiare il loro cibo.
Quale piccolo seme usò Gesù per parlare del regno di Dio?|Il seme di senape|Il seme di mela|Il seme di lino|Il seme di zucca|Matteo 13:31-32|È piccolissimo, ma diventa una grande pianta.
Che cosa fece Gesù ai piedi dei discepoli durante l'ultima cena?|Li lavò|Li fasciò|Li misurò|Li coprì con un mantello|Giovanni 13:5|Insegnò a servire gli altri.
Quale governatore romano consegnò Gesù perché fosse crocifisso?|Pilato|Felice|Festo|Publio|Matteo 27:24-26|Si lavò le mani davanti alla folla.
Quale discepolo volle vedere i segni dei chiodi prima di credere?|Tommaso|Andrea|Filippo|Matteo|Giovanni 20:24-28|Poi disse a Gesù: Signore mio e Dio mio.
Chi fece rotolare via la pietra dal sepolcro di Gesù?|Un angelo|Pietro|I soldati|Giuseppe d'Arimatea|Matteo 28:2-3|Il suo vestito era bianco come la neve.
Che cosa fece Gesù ai tavoli dei cambiavalute nel tempio?|Li rovesciò|Li comprò|Li pulì|Li riparò|Matteo 21:12-13|Il tempio doveva essere una casa di preghiera.
Chi dobbiamo amare come noi stessi, secondo Gesù?|Il prossimo|Solo gli amici|Solo la famiglia|I più forti|Matteo 22:37-39|È il secondo grande comandamento, dopo l'amore per Dio.
Quali rami prese la folla quando Gesù entrò a Gerusalemme?|Rami di palma|Rami di olivo|Rami di fico|Rami di quercia|Giovanni 12:13|Gridavano «Osanna!».
Che cosa promise Gesù all'uomo crocifisso che si fidò di lui?|Che sarebbe stato con lui in paradiso|Che sarebbe diventato re|Che avrebbe avuto molto oro|Che sarebbe sceso dalla croce|Luca 23:42-43|Non è mai troppo tardi per rivolgersi a Gesù.
Quanti uomini furono crocifissi insieme a Gesù?|2|1|3|12|Matteo 27:38|Uno alla sua destra e uno alla sua sinistra.
A che cosa Gesù paragonò i suoi discepoli, oltre che alla luce?|Al sale|Al miele|All'olio|Allo zucchero|Matteo 5:13|Il sale dà sapore e conserva.
Chi cercò di far cadere Gesù in tentazione nel deserto?|Il diavolo|Erode|Giuda|Un soldato|Matteo 4:1|Gesù rispose ogni volta con la Bibbia.`,
// Esperto
`Chi chiese a Pilato il corpo di Gesù?|Giuseppe d'Arimatea|Simone di Cirene|Iairo|Zaccheo|Matteo 27:57-60|Lo depose nella propria tomba nuova, scavata nella roccia.
Per quanti giorni Gesù digiunò nel deserto?|40|7|12|30|Matteo 4:2|Rispose alla tentazione citando le Scritture.
Su quale albero salì Zaccheo per vedere Gesù?|Un sicomoro|Un olivo|Una palma|Un cedro|Luca 19:4|Gesù lo chiamò per nome e andò a casa sua.
Chi fu risuscitato quando era nel sepolcro già da quattro giorni?|Lazzaro|Il figlio della vedova di Nain|Il servo del centurione|Eutico|Giovanni 11:39-44|Gesù dichiarò di essere la risurrezione e la vita.
Quale fariseo andò a parlare con Gesù di notte?|Nicodemo|Gamaliele|Caiafa|Simone|Giovanni 3:1-2|Gesù gli parlò della necessità di nascere di nuovo.
Chi fu costretto a portare la croce di Gesù?|Simone di Cirene|Barabba|Giuseppe d'Arimatea|Giovanni|Matteo 27:32|Marco ricorda anche i suoi figli, Alessandro e Rufo.
Quanti dei dieci lebbrosi guariti tornarono a ringraziare Gesù?|Uno|Due|Cinque|Nessuno|Luca 17:15-17|Era un Samaritano.
In quale luogo Gesù pregò la notte del suo arresto?|Getsemani|Betania|Gerico|Capernaum|Matteo 26:36-39|Si sottomise pienamente alla volontà del Padre.
Quale prigioniero fu liberato al posto di Gesù?|Barabba|Sila|Giasone|Stefano|Matteo 27:26|La folla scelse Barabba e chiese la crocifissione di Gesù.
Quante volte Pietro rinnegò Gesù?|Tre|Una|Due|Sette|Luca 22:54-61|Dopo la risurrezione Gesù gli affidò di nuovo le sue pecore.
Quali personaggi apparvero accanto a Gesù trasfigurato?|Mosè ed Elia|Abramo e Davide|Isaia e Geremia|Elia ed Eliseo|Matteo 17:3|Pietro propose di fare tre tende.
In quale villaggio Gesù cambiò l'acqua in vino?|Cana|Nazaret|Betania|Emmaus|Giovanni 2:1-11|Fu il primo dei suoi segni.
Dove Pietro doveva trovare la moneta per la tassa del tempio?|Nella bocca di un pesce|In un campo|In una giara|Sotto una pietra|Matteo 17:27|Bastava per Gesù e per Pietro.
Quale re cercò di uccidere il bambino Gesù?|Erode|Augusto|Archelao|Agrippa|Matteo 2:13-16|Un angelo avvertì Giuseppe in sogno.
Quale discepolo camminò sull'acqua verso Gesù?|Pietro|Giovanni|Andrea|Tommaso|Matteo 14:29|Quando ebbe paura del vento cominciò ad affondare.
Con quanti pani e pesci Gesù sfamò cinquemila uomini?|5 pani e 2 pesci|7 pani e 2 pesci|2 pani e 5 pesci|12 pani e 3 pesci|Matteo 14:17|Avanzarono dodici ceste piene.
Quale sorella di Marta ascoltava seduta ai piedi di Gesù?|Maria|Salome|Giovanna|Susanna|Luca 10:39|Gesù disse che aveva scelto la parte buona.
A chi affidò Gesù sua madre dalla croce?|Al discepolo che amava|A Pietro|A Giuseppe d'Arimatea|A Maria Maddalena|Giovanni 19:26-27|Da quel momento la prese in casa sua.
A chi apparve per prima Gesù risorto, secondo Marco?|Maria Maddalena|Marta|Salome|Giovanna|Marco 16:9|Andò ad annunciarlo a quelli che erano stati con lui.
In quale città fu allevato Gesù?|Nazaret|Betlemme|Gerico|Gerusalemme|Luca 4:16|Nella sinagoga lesse un passo di Isaia.
Che cosa offrì la vedova povera nel tempio?|Due spiccioli|Una tortora|Un siclo|Una misura di farina|Marco 12:42|Gesù disse che aveva dato più di tutti.
Quante vergini della parabola portarono olio di riserva?|5|10|7|3|Matteo 25:1-4|Le altre cinque trovarono la porta chiusa.`
],
// La chiesa
[
// Semplice
`Chi scese sui discepoli il giorno della Pentecoste?|Lo Spirito Santo|Elia|Mosè|L'angelo Gabriele|Atti 2:4|Gesù lo aveva promesso.
Dove andò Gesù quaranta giorni dopo la risurrezione?|In cielo|A Roma|In Egitto|A Damasco|Atti 1:9-11|Due uomini vestiti di bianco dissero che ritornerà.
Con quale altro nome è conosciuto l'apostolo Paolo?|Saulo|Simone|Levi|Cefa|Atti 13:9|Saulo è il suo nome ebraico.
Chi parlò a Saulo sulla via di Damasco?|Gesù|Mosè|Un re|Pietro|Atti 9:3-5|Da quel giorno la sua vita cambiò.
Come si chiamano i seguaci di Gesù Cristo?|Cristiani|Filistei|Farisei|Romani|Atti 11:26|Il nome viene da «Cristo».
Quale libro racconta i primi passi della chiesa?|Atti|Genesi|Salmi|Giona|Atti 1:1-2|Lo scrisse Luca, come continuazione del suo Vangelo.
Qual è l'ultimo libro della Bibbia?|Apocalisse|Matteo|Malachia|Atti|Apocalisse 1:1|Parla della vittoria finale di Dio.
Che cosa faceva Saulo ai cristiani prima di incontrare Gesù?|Li perseguitava|Li ospitava|Li curava|Li istruiva|Atti 8:3|Gesù può cambiare chiunque.
Come viaggiò Paolo verso Roma?|In nave|A cavallo|Su un cammello|Su un carro|Atti 27:1-2|Incontrò una tempesta terribile.
Che cosa scriveva Paolo alle chiese lontane?|Lettere|Canzoni|Mappe|Ricette|1 Corinzi 1:1-2|Molte sono nella nostra Bibbia.
Che cosa facevano i primi cristiani con i loro beni?|Li condividevano|Li nascondevano|Li bruciavano|Li contavano ogni giorno|Atti 2:44-45|Così nessuno restava nel bisogno.
Che cosa facevano Paolo e Sila in prigione, di notte?|Pregavano e cantavano|Scavavano un tunnel|Piangevano|Dormivano|Atti 16:25|Gli altri prigionieri li ascoltavano.
Che cosa aprì le porte della prigione di Paolo e Sila?|Un terremoto|Una chiave|Un soldato|Il vento|Atti 16:26|Si sciolsero anche le catene.
Che cosa chiede Paolo ai figli verso i genitori?|Di ubbidire|Di partire|Di tacere|Di correre|Efesini 6:1-4|Paolo chiede anche ai padri di non far arrabbiare i figli.
Come vuole Dio che si doni?|Con gioia|Con rabbia|Con paura|Con tristezza|2 Corinzi 9:7|Donare non deve essere un obbligo.
Secondo la prima lettera di Giovanni, che cos'è Dio?|Amore|Silenzio|Vento|Una stella|1 Giovanni 4:8|Chi ama conosce Dio.
Che cosa ricordano i cristiani con il pane e il calice?|La morte di Gesù|Le nozze di Cana|Il diluvio|La torre di Babele|1 Corinzi 11:24-26|Gesù chiese di farlo in memoria di lui.
Quale apostolo parlò alla folla a Pentecoste?|Pietro|Paolo|Tommaso|Matteo|Atti 2:14|Spiegò a tutti chi è Gesù.
Che cosa cominciò a fare lo zoppo guarito da Pietro?|Camminare e saltare|Nuotare|Suonare|Pescare|Atti 3:8|Entrò nel tempio lodando Dio.
Con che cosa era legato Pietro in prigione?|Con delle catene|Con delle corde|Con una rete|Con una cintura|Atti 12:6-7|Caddero dalle sue mani quando arrivò l'angelo.
Che cosa asciugherà Dio dai nostri occhi, secondo l'Apocalisse?|Le lacrime|La pioggia|La polvere|La rugiada|Apocalisse 21:4|Non ci saranno più dolore e morte.
Che cosa colpì la nave che portava Paolo a Roma?|Una tempesta|Un incendio|Una balena|Un'altra nave|Atti 27:18-20|Per molti giorni non si videro né sole né stelle.`,
// Intermedio
`Per quanti giorni Saulo restò cieco?|3|1|7|40|Atti 9:9|In quei giorni non mangiò e non bevve.
Quale discepolo di Damasco andò a pregare per Saulo?|Anania|Stefano|Barnaba|Filippo|Atti 9:10-17|All'inizio aveva paura di lui.
In che modo Saulo scappò da Damasco?|Calato in una cesta|In barca|Vestito da soldato|Nascosto in un carro|Atti 9:25|I suoi amici lo fecero scendere dalle mura.
Che cosa chiedeva lo zoppo alla porta del tempio?|L'elemosina|Dell'acqua|Un vestito|Un posto per dormire|Atti 3:2-3|Ricevette molto di più: la guarigione.
Quale rumore si sentì dal cielo a Pentecoste?|Quello di un vento forte|Quello di una tromba|Quello di un tamburo|Quello di un cavallo|Atti 2:2|Riempì tutta la casa.
Chi era Cornelio?|Un centurione romano|Un pescatore|Un re|Un sacerdote|Atti 10:1-5|Un angelo gli disse di far chiamare Pietro.
Che cosa chiese il carceriere di Filippi a Paolo e Sila?|Che cosa fare per essere salvato|Come riparare le porte|Quanto denaro avevano|Da quale città venivano|Atti 16:30-34|Quella notte tutta la sua famiglia credette.
Quale donna fu risuscitata mentre Pietro pregava?|Tabita|Lidia|Febe|Marta|Atti 9:36-41|Cuciva vestiti per le vedove.
Quale di questi fa parte del frutto dello Spirito?|La pazienza|La furbizia|La ricchezza|La fama|Galati 5:22|Paolo elenca nove qualità.
Quale pezzo dell'armatura di Dio rappresenta la fede?|Lo scudo|L'elmo|La spada|La cintura|Efesini 6:16|Serve a fermare le frecce infuocate.
Che cos'è la spada dello Spirito?|La parola di Dio|La pace|La gioia|La pazienza|Efesini 6:17|Anche Gesù la usò contro le tentazioni.
A che cosa Paolo paragona la chiesa, fatta di tante parti diverse?|A un corpo|A una nave|A un esercito|A una montagna|1 Corinzi 12:12-27|Ognuno è diverso e ognuno serve.
Quale giovane collaboratore ricevette due lettere da Paolo?|Timoteo|Tito|Marco|Eutico|2 Timoteo 1:1-2|Paolo gli voleva bene come a un figlio.
Da dove cadde Eutico mentre Paolo parlava?|Da una finestra|Da un albero|Da una barca|Da un cavallo|Atti 20:9-12|Si era addormentato, ma tornò in vita.
Chi fu il primo credente ucciso per la sua fede in Gesù?|Stefano|Barnaba|Sila|Luca|Atti 7:59-60|Chiese a Dio di perdonare chi lo colpiva.
Nell'Apocalisse, che cosa fa Gesù davanti alla porta?|Bussa|La rompe|La dipinge|La chiude a chiave|Apocalisse 3:20|Entra da chi gli apre.
In quale città Paolo arrivò da prigioniero dopo il naufragio?|Roma|Atene|Corinto|Antiochia|Atti 28:16|Anche lì continuò a parlare di Gesù.
Quale piccola parte del corpo può fare grandi danni, secondo Giacomo?|La lingua|La mano|L'occhio|Il piede|Giacomo 3:5|È come una scintilla che incendia un bosco.
Che cosa possiamo chiedere a Dio se ci manca, secondo Giacomo?|La saggezza|Un palazzo|La vittoria nei giochi|Una nave|Giacomo 1:5|Dio la dona con generosità.
Chi scrisse sia un Vangelo sia il libro degli Atti?|Luca|Matteo|Marco|Giovanni|Luca 1:1-3; Atti 1:1|Dedicò i due libri a Teofilo.
Che cosa disse Pietro di non avere da dare allo zoppo?|Argento e oro|Pane e acqua|Vestiti e scarpe|Tempo|Atti 3:6|Gli diede ciò che aveva: la guarigione nel nome di Gesù.
Quante persone morirono nel naufragio di Paolo?|Nessuna|7|12|100|Atti 27:22-24, 44|Dio lo aveva promesso a Paolo.`,
// Esperto
`Chi fu lapidato mentre pregava per i suoi persecutori?|Stefano|Giacomo|Filippo|Barnaba|Atti 7:59-60|Saulo approvava la sua uccisione.
In quale città i discepoli furono chiamati cristiani per la prima volta?|Antiochia|Gerusalemme|Efeso|Corinto|Atti 11:26|Barnaba e Saulo vi insegnarono per un anno intero.
Con chi cantava Paolo nella prigione di Filippi?|Sila|Barnaba|Timoteo|Luca|Atti 16:25|Quella notte il carceriere credette con tutta la sua casa.
Su quale isola Giovanni ricevette la rivelazione dell'Apocalisse?|Patmos|Malta|Cipro|Creta|Apocalisse 1:9|Vi si trovava a causa della testimonianza di Gesù.
Su quale isola arrivò Paolo dopo il naufragio?|Malta|Cipro|Creta|Patmos|Atti 28:1|Gli abitanti accolsero i naufraghi con grande umanità.
Quale commerciante di porpora credette a Filippi?|Lidia|Priscilla|Tabita|Febe|Atti 16:14-15|Il Signore le aprì il cuore e lei aprì la sua casa.
A quante chiese dell'Asia è indirizzata l'Apocalisse?|7|3|10|12|Apocalisse 1:11|Ogni chiesa riceve un messaggio nei capitoli 2 e 3.
Quale mestiere avevano in comune Paolo, Aquila e Priscilla?|Fabbricanti di tende|Pescatori|Falegnami|Vasai|Atti 18:2-3|A Corinto Paolo abitò e lavorò con loro.
Chi prese il posto di Giuda tra i dodici?|Mattia|Barnaba|Sila|Tito|Atti 1:26|Doveva essere stato testimone della risurrezione di Gesù.
Chi spiegò il libro di Isaia al funzionario etiope?|Filippo|Pietro|Apollo|Anania|Atti 8:30-35|Partendo da quel testo, gli annunciò Gesù.
Quali coniugi mentirono sul prezzo di un terreno?|Anania e Saffira|Aquila e Priscilla|Felice e Drusilla|Filemone e Apfia|Atti 5:1-10|Pietro disse che avevano mentito a Dio.
Quale apostolo fu svegliato in prigione da un angelo?|Pietro|Giacomo|Andrea|Tommaso|Atti 12:7|Le catene gli caddero dalle mani.
Verso quale città andava Saulo quando Gesù gli apparve?|Damasco|Antiochia|Tarso|Efeso|Atti 9:3-5|Voleva arrestare i seguaci di Gesù.
Quanti uomini furono scelti per servire alle mense?|7|12|3|10|Atti 6:3|Tra loro c'erano Stefano e Filippo.
Che cosa si posò sui discepoli il giorno della Pentecoste?|Lingue come di fuoco|Una colomba|Una nuvola|Della cenere|Atti 2:3|Tutti furono riempiti di Spirito Santo.
Per quanti giorni Gesù risorto si fece vedere dagli apostoli?|40|50|3|12|Atti 1:3|Parlava loro delle cose del regno di Dio.
Secondo Paolo, qual è la più grande tra fede, speranza e amore?|L'amore|La fede|La speranza|Nessuna delle tre|1 Corinzi 13:13|È la conclusione del capitolo sull'amore.
A chi si appellò Paolo durante il processo?|A Cesare|Ad Agrippa|A Felice|A Erode|Atti 25:11|Per questo fu mandato a Roma.
Quante persone si aggiunsero ai credenti il giorno della Pentecoste?|Circa 3.000|Circa 5.000|Circa 120|Circa 500|Atti 2:41|Accettarono la parola e furono battezzate.
Quale animale si attaccò alla mano di Paolo a Malta?|Una vipera|Uno scorpione|Un ragno|Un cane|Atti 28:3|Paolo la scosse nel fuoco e non ne ebbe alcun male.
Ai piedi di chi furono deposti i mantelli di chi lapidava Stefano?|Saulo|Barnaba|Gamaliele|Nicolao|Atti 7:58|Quel giovane sarebbe diventato l'apostolo Paolo.
Che cosa vide scendere dal cielo Pietro, pieno di animali?|Un grande lenzuolo|Una scala|Un carro di fuoco|Un'arca|Atti 10:11|Dio lo preparava a entrare in casa di Cornelio.`
],
// I testimoni
[
// Semplice
`Chi ricevette dal padre una veste speciale?|Giuseppe|Beniamino|Mosè|Davide|Genesi 37:3-4|I suoi fratelli diventarono gelosi.
Chi era il fratello di Caino?|Abele|Noè|Isacco|Esaù|Genesi 4:2|Abele era pastore, Caino coltivava la terra.
Quale uomo piccolo di statura salì su un albero per vedere Gesù?|Zaccheo|Nicodemo|Tommaso|Lazzaro|Luca 19:2-5|Gesù andò a casa sua.
Quale amico di Gesù uscì vivo dal sepolcro?|Lazzaro|Andrea|Barabba|Zaccheo|Giovanni 11:43-44|Era il fratello di Marta e Maria.
A quale apostolo Gesù diede un nome che vuol dire «pietra»?|Pietro|Matteo|Tommaso|Filippo|Giovanni 1:42|Prima si chiamava Simone.
Chi mangiava locuste e miele selvatico nel deserto?|Giovanni il battista|Giuda|Stefano|Aaronne|Matteo 3:4|Preparava la strada a Gesù.
Quale bambino sentì Dio chiamarlo di notte?|Samuele|Davide|Beniamino|Isacco|1 Samuele 3:4-10|Rispose che era pronto ad ascoltare.
Chi era la sorella di Marta?|Maria|Eva|Rut|Sara|Luca 10:39|Le piaceva ascoltare Gesù.
Quale re non voleva lasciar partire Israele?|Il faraone|Erode|Saul|Davide|Esodo 5:1-2|Cambiò idea solo dopo dieci piaghe.
Chi era il padre di Giuseppe, il ragazzo che faceva sogni speciali?|Giacobbe|Noè|Mosè|Davide|Genesi 37:3-5|Giacobbe era chiamato anche Israele.
Quale profeta fu nutrito dai corvi?|Elia|Giona|Daniele|Isaia|1 Re 17:4-6|Gli portavano pane e carne due volte al giorno.
Quale donna molto anziana ebbe un figlio di nome Isacco?|Sara|Eva|Rut|Ester|Genesi 21:2-3|Dio aveva mantenuto la sua promessa.
Chi era Golia?|Un gigante filisteo|Un re d'Israele|Un profeta|Un pastore|1 Samuele 17:4, 16|Per quaranta giorni spaventò l'esercito di Israele.
Quale apostolo prima perseguitava i cristiani?|Paolo|Pietro|Andrea|Filippo|1 Timoteo 1:12-13|Raccontò lui stesso come Dio lo aveva perdonato.
Chi scappò invece di ubbidire a Dio?|Giona|Noè|Abramo|Samuele|Giona 1:1-3|Doveva andare a Ninive, ma prese un'altra direzione.
Chi lasciò il suo paese perché Dio glielo chiese?|Abramo|Golia|Erode|Pilato|Genesi 12:1-4|Partì senza conoscere la strada.
Quale re era famoso per la sua saggezza?|Salomone|Saul|Erode|Acab|1 Re 10:24|Venivano da lontano per ascoltarlo.
Chi sognò covoni e stelle che si inchinavano davanti a lui?|Giuseppe|Gedeone|Pietro|Samuele|Genesi 37:7-9|I fratelli non furono contenti di quei sogni.
Chi disse di non conoscere Gesù e poi pianse?|Pietro|Giovanni|Filippo|Lazzaro|Luca 22:61-62|Più tardi Gesù gli affidò le sue pecore.
Chi erano Giacomo e Giovanni?|Due fratelli pescatori|Due re|Due soldati|Due sacerdoti|Matteo 4:21-22|Lasciarono la barca per seguire Gesù.
Quale donna non volle lasciare sola la suocera Naomi?|Rut|Dalila|Eva|Izebel|Rut 1:16|Diventò la bisnonna del re Davide.
Chi entrò nell'arca insieme a Noè?|La sua famiglia|I suoi vicini|Il re|Dodici soldati|Genesi 7:7; 1 Pietro 3:20|Erano otto persone in tutto.`,
// Intermedio
`Chi erano i figli gemelli di Isacco?|Giacobbe ed Esaù|Caino e Abele|Pietro e Andrea|Mosè e Aaronne|Genesi 25:24-26|Erano molto diversi tra loro.
Quale compito diede il faraone a Giuseppe?|Governare l'Egitto|Costruire navi|Guidare i cavalli|Insegnare a leggere|Genesi 41:41|Giuseppe mise da parte il grano per la carestia.
Quale sacerdote si prese cura del piccolo Samuele?|Eli|Aaronne|Zaccaria|Caiafa|1 Samuele 2:11|Viveva nella casa del Signore a Silo.
Quale re diventò geloso di Davide?|Saul|Salomone|Erode|Dario|1 Samuele 18:7-9|Il popolo cantava le vittorie di Davide.
Chi era il più giovane dei figli di Giacobbe?|Beniamino|Giuda|Ruben|Levi|Genesi 42:13|Era figlio di Rachele, come Giuseppe.
Quale ministro malvagio voleva eliminare i Giudei?|Aman|Mardocheo|Naaman|Natan|Ester 3:6|Ester lo smascherò davanti al re.
Chi restò muto fino alla nascita di suo figlio Giovanni?|Zaccaria|Giuseppe|Simeone|Eli|Luca 1:20, 63-64|Non aveva creduto alle parole dell'angelo.
Quale parente di Maria aspettava un bambino in età avanzata?|Elisabetta|Marta|Lidia|Debora|Luca 1:36|Quel bambino era Giovanni il battista.
Chi sfidò i profeti di Baal?|Elia|Eliseo|Giona|Isaia|1 Re 18:21-38|Dio rispose mandando il fuoco dal cielo.
Quale apostolo era fratello di Pietro?|Andrea|Giovanni|Giacomo|Filippo|Matteo 4:18|Fu lui a portare Pietro da Gesù.
Quale moglie era la più amata da Giacobbe?|Rachele|Lea|Sara|Rebecca|Genesi 29:30|Fu la madre di Giuseppe e Beniamino.
Chi fu gettato dai suoi fratelli in una cisterna vuota?|Giuseppe|Davide|Samuele|Beniamino|Genesi 37:24|Dio trasformò quel male in bene.
Chi era il padre della ragazzina di dodici anni risuscitata da Gesù?|Iairo|Zaccheo|Nicodemo|Cornelio|Marco 5:22-42|Gesù gli disse di continuare ad avere fede.
Chi aiutò Saulo a farsi accettare dagli apostoli?|Barnaba|Stefano|Sila|Luca|Atti 9:26-27|Il suo nome vuol dire «figlio di consolazione».
Quale re scoprì chi era la vera madre di un bambino?|Salomone|Davide|Saul|Erode|1 Re 3:24-27|La vera madre voleva soprattutto salvare il figlio.
Quali esploratori si fidarono di Dio e non ebbero paura dei giganti?|Giosuè e Caleb|Mosè e Aaronne|Pietro e Giovanni|Davide e Gionatan|Numeri 14:6-9|Gli altri dieci avevano spaventato il popolo.
Chi spiegò i sogni del coppiere e del panettiere in prigione?|Giuseppe|Daniele|Mosè|Samuele|Genesi 40:5-22|Diceva che solo Dio sa spiegare i sogni.
Chi restò a guardare il canestro del piccolo Mosè da lontano?|Sua sorella|Suo padre|Una guardia|Un pescatore|Esodo 2:4-8|Poi fece chiamare proprio la mamma di Mosè.
Quale anziano prese in braccio il bambino Gesù e ringraziò Dio?|Simeone|Nicodemo|Zaccheo|Pilato|Luca 2:25-32|Aspettava quel momento da tutta la vita.
Chi chiese a Gesù di guarire il suo servo con una sola parola?|Un centurione|Un re|Un pescatore|Un sacerdote|Matteo 8:5-10|Gesù ammirò la sua fede.
Quale donna diede da bere ai cammelli del servo di Abramo?|Rebecca|Sara|Rachele|Rut|Genesi 24:15-20|Poi diventò la moglie di Isacco.
Quale profeta chiese del pane a una vedova che aveva poca farina?|Elia|Giona|Isaia|Samuele|1 Re 17:10-16|La farina e l'olio non finirono più.`,
// Esperto
`Quale figlio di Saul fu grande amico di Davide?|Gionatan|Abner|Ioab|Absalom|1 Samuele 18:1-3|Strinse un patto con Davide perché lo amava come sé stesso.
Chi sposò Rut a Betlemme?|Boaz|Elimelec|Obed|Isai|Rut 4:13|Dalla loro discendenza nacque il re Davide.
Quale capo dell'esercito siro guarì dalla lebbra nel Giordano?|Naaman|Sisera|Ben-Adad|Abner|2 Re 5:14|All'inizio si era offeso per l'ordine semplice di Eliseo.
Chi nascose le spie israelite a Gerico?|Raab|Dalila|Iael|Mical|Giosuè 2:1-6|Una cordicella scarlatta alla finestra protesse la sua casa.
Quale compagno di Paolo era medico?|Luca|Marco|Dema|Tito|Colossesi 4:14|Paolo lo chiama il caro medico.
Quale esattore delle imposte diventò apostolo?|Matteo|Andrea|Filippo|Simone|Matteo 9:9|Si alzò subito dal banco delle imposte e seguì Gesù.
Chi era il padre di Giovanni Battista?|Zaccaria|Simeone|Eli|Cleopa|Luca 1:13|Rimase muto fino alla nascita del figlio.
Quale figlio si ribellò al re Davide?|Absalom|Amnon|Salomone|Natan|2 Samuele 15:10-14|Davide pianse amaramente la sua morte.
Quale re sposò Izebel?|Acab|Geroboamo|Ezechia|Giosia|1 Re 16:30-31|Con lei promosse il culto di Baal in Israele.
Chi partì con Paolo per il primo viaggio missionario?|Barnaba|Sila|Luca|Timoteo|Atti 13:2-4|Lo Spirito Santo li mise a parte mentre la chiesa pregava.
Chi era il fratello gemello di Giacobbe?|Esaù|Labano|Ismaele|Lot|Genesi 25:25-26|Era un cacciatore esperto.
Quale donna pregò a Silo per avere un figlio?|Anna|Peninna|Naomi|Sara|1 Samuele 1:10-11|Il sacerdote Eli credette che fosse ubriaca.
Quale regina chiese al re di salvare il popolo ebraico?|Ester|Vasti|Atalia|Izebel|Ester 7:3-4|Smascherò il piano di Aman durante un banchetto.
Chi era la sorella di Aaronne?|Maria|Debora|Sefora|Lea|Esodo 15:20|Guidò le donne con il timpano dopo il passaggio del mare.
Chi era la madre di Giovanni il battista?|Elisabetta|Anna|Salome|Susanna|Luca 1:57-60|Era parente di Maria.
Chi condusse Simon Pietro da Gesù?|Andrea|Filippo|Giacomo|Natanaele|Giovanni 1:40-42|Gli disse di aver trovato il Messia.
Chi camminò con Dio e poi scomparve, perché Dio lo prese?|Enoc|Noè|Set|Lamec|Genesi 5:24|Era il padre di Metusela.
Quale profeta rimproverò Davide raccontandogli la storia di un'agnellina?|Natan|Gad|Samuele|Elia|2 Samuele 12:1-7|Davide riconobbe di aver peccato contro il Signore.
Chi prese il mantello di Elia e continuò la sua opera?|Eliseo|Gheazi|Abdia|Micaia|2 Re 2:13-15|Con quel mantello percosse le acque del Giordano.
Quale fratello uccise Abele?|Caino|Set|Lamec|Enoc|Genesi 4:8|Dio non aveva guardato con favore la sua offerta.
Chi allevò Ester dopo la morte dei suoi genitori?|Mardocheo|Aman|Egai|Esdra|Ester 2:7|Era suo cugino.
Quale figlia di Saul diventò moglie di Davide?|Mical|Merab|Abigail|Tamar|1 Samuele 18:27|Lo salvò calandolo dalla finestra.`
],
// Luoghi e oggetti
[
// Semplice
`Quale mare si aprì davanti agli Israeliti?|Il mar Rosso|Il mar Morto|Il mare di Galilea|Il mar Nero|Esodo 14:21-22|Israele passò all'asciutto.
Di che materiale era l'arca di Noè?|Legno|Pietra|Ferro|Paglia|Genesi 6:14|Era ricoperta di pece per non far entrare l'acqua.
Che cosa lanciò Davide contro Golia?|Una pietra|Una lancia|Una freccia|Un bastone|1 Samuele 17:49|Aveva scelto pietre lisce nel torrente.
In quale paese regnava il faraone?|In Egitto|In Israele|In Grecia|A Roma|Esodo 1:8-11|Vicino al grande fiume Nilo.
Su che cosa erano scritti i dieci comandamenti?|Su tavole di pietra|Su un foglio di carta|Su una stoffa|Su un tronco|Esodo 31:18|Mosè scese dal monte portandole in mano.
In quale città si trovava il tempio di Salomone?|Gerusalemme|Betlemme|Nazaret|Gerico|2 Cronache 3:1|È anche la meta di questo gioco!
Che cosa usavano per pescare Pietro e i suoi amici?|Le reti|Le lance|Le frecce|I secchi|Matteo 4:18-20|Le lasciarono per seguire Gesù.
In quante grandi parti, chiamate Testamenti, si divide la Bibbia?|2|3|4|10|Da Genesi ad Apocalisse|L'Antico viene prima di Gesù, il Nuovo parla di lui.
Qual è il primo libro della Bibbia?|Genesi|Esodo|Matteo|Salmi|Genesi 1:1|Il suo nome vuol dire «origine».
Quanti sono i Vangeli?|4|2|7|12|Da Matteo a Giovanni|Matteo, Marco, Luca e Giovanni.
Dove la mamma di Mosè nascose il suo bambino?|In un canestro sul fiume|In una grotta|Sotto una tenda|In un pozzo|Esodo 2:3|Il canestro galleggiava tra le canne del Nilo.
Quali strumenti suonarono i sacerdoti intorno a Gerico?|Le trombe|Le arpe|I tamburi|I flauti|Giosuè 6:4|Erano fatte con corni di montone.
Che cosa chiudeva il sepolcro di Gesù?|Una grande pietra|Una porta di ferro|Una rete|Una tenda|Matteo 27:60|La domenica mattina era stata spostata.
Che cosa guidava di notte gli Israeliti nel deserto?|Una colonna di fuoco|Una stella|La luna|Una lampada|Esodo 13:21|Di giorno era una colonna di nuvola.
Dove si trovava Gesù quando calmò la tempesta?|In una barca|In una tenda|In una casa|Su un monte|Marco 4:36-39|Stava dormendo su un cuscino.
Dove abitavano gli Israeliti nel deserto?|In tende|In castelli|In grotte|In case di legno|Esodo 33:8|Le smontavano ogni volta che ripartivano.
Che cosa usò Mosè per colpire la roccia?|Il suo bastone|Un martello|Una spada|Una pietra|Esodo 17:5-6|Dalla roccia uscì l'acqua.
Che cosa diventò l'acqua alle nozze di Cana?|Vino|Latte|Olio|Miele|Giovanni 2:9-11|Fu il primo segno fatto da Gesù.
Dove cadde il seme che portò molto frutto?|Nella terra buona|Sulla strada|Tra i sassi|Tra le spine|Matteo 13:8, 23|La terra buona è chi ascolta e capisce la parola di Dio.
Che cosa non si nasconde sotto un recipiente, secondo Gesù?|Una lampada|Un pane|Una moneta|Un libro|Matteo 5:15-16|La nostra luce deve illuminare gli altri.
Quale grande luce creò Dio per il giorno?|Il sole|La luna|Il fuoco|Il lampo|Genesi 1:16|Per la notte creò la luna e le stelle.
In quale città entrò Gesù su un asino tra la folla in festa?|Gerusalemme|Nazaret|Roma|Damasco|Matteo 21:7-10|Era pochi giorni prima della sua morte.`,
// Intermedio
`Su quale monte andò Gesù a pregare prima dell'arresto?|Il monte degli Ulivi|Il Sinai|Il Nebo|Il Carmelo|Luca 22:39-41|Lì si trovava il Getsemani.
In quale città viveva Zaccheo?|Gerico|Betlemme|Nazaret|Damasco|Luca 19:1-2|È la stessa città delle mura crollate.
In quale villaggio vivevano Marta, Maria e Lazzaro?|Betania|Cana|Betlemme|Emmaus|Giovanni 11:1|Era vicino a Gerusalemme.
Che cosa si strappò nel tempio quando morì Gesù?|La cortina|Il tappeto|La bandiera|Il libro della legge|Matteo 27:51|Si aprì in due, da cima a fondo.
Che cosa usò Gedeone per chiedere un segno a Dio?|Un vello di lana|Una spada|Una lampada|Un bastone|Giudici 6:37-40|Una notte si bagnò solo la lana, la notte dopo solo la terra.
Che cosa vide Eliseo quando Elia fu portato in cielo?|Un carro di fuoco|Una nave|Una scala|Un arcobaleno|2 Re 2:11-13|Eliseo raccolse il mantello di Elia.
Quale enorme frutto portarono gli esploratori da Canaan?|Un grappolo d'uva|Un'anguria|Un melone|Una zucca|Numeri 13:23|Lo portavano in due, appeso a un'asta.
Che cosa scorre nella terra promessa, secondo la Bibbia?|Latte e miele|Vino e olio|Oro e argento|Acqua e sale|Esodo 3:8|Vuol dire che era una terra ricca e fertile.
Qual è il primo libro del Nuovo Testamento?|Matteo|Marco|Atti|Romani|Matteo 1:1|Comincia con gli antenati di Gesù.
Quanti libri ha la Bibbia in tutto?|66|39|27|100|Da Genesi ad Apocalisse|Sono 39 nell'Antico e 27 nel Nuovo Testamento.
Per quanti giorni gli Israeliti marciarono intorno a Gerico?|7|3|12|40|Giosuè 6:3-4|L'ultimo giorno fecero sette giri.
Dove pescavano Pietro e Andrea?|Nel mare di Galilea|Nel mar Morto|Nel mar Rosso|Nel Nilo|Matteo 4:18|In realtà è un grande lago.
Che cosa significa il nome Golgota?|Luogo del teschio|Casa del pane|Città della pace|Monte del sole|Giovanni 19:17|È il luogo dove Gesù fu crocifisso.
In quale città viveva Maria quando le parlò l'angelo?|Nazaret|Betlemme|Gerico|Gerusalemme|Luca 1:26-27|Era un villaggio della Galilea.
Che cosa usò Giacobbe come cuscino quando sognò la scala?|Una pietra|Un sacco di grano|Un pezzo di legno|Una pecora|Genesi 28:11, 18|La mattina la mise in piedi come ricordo.
Con le foglie di quale albero si coprirono Adamo ed Eva?|Il fico|L'olivo|La palma|La quercia|Genesi 3:7|Avevano scoperto di essere nudi.
Che cosa nascondevano nelle brocche gli uomini di Gedeone?|Delle fiaccole|Delle pietre|Delle monete|Dell'acqua|Giudici 7:16-20|Ruppero le brocche e la luce spaventò i nemici.
Che cosa trovò nascosto nel campo l'uomo della parabola?|Un tesoro|Un pozzo|Una spada|Un agnello|Matteo 13:44|Vendette tutto per comprare quel campo.
Per che cosa il mercante della parabola vendette tutto?|Per una perla|Per una nave|Per una casa|Per un cavallo|Matteo 13:45-46|Il regno di Dio vale più di ogni altra cosa.
In quale paese fu portato Giuseppe come schiavo?|In Egitto|A Babilonia|In Grecia|In Siria|Genesi 39:1|Più tardi ne diventò il governatore.
Che cosa rifiutò Davide prima di combattere contro Golia?|L'armatura di Saul|La fionda|Le pietre|Il bastone|1 Samuele 17:38-39|Non era abituato a portarla.
Come si chiamava la grande tenda dove Israele adorava Dio nel deserto?|Tabernacolo|Sinagoga|Palazzo|Cenacolo|Esodo 40:34-36|Si poteva smontare e trasportare.`,
// Esperto
`Di quale città era originario Paolo?|Tarso|Damasco|Antiochia|Efeso|Atti 21:39|Tarso si trovava in Cilicia.
Su quale monte Elia sfidò i profeti di Baal?|Carmelo|Sinai|Nebo|Tabor|1 Re 18:19-20|Il fuoco del Signore consumò l'olocausto e perfino l'acqua.
Quante monete d'argento ricevette Giuda per tradire Gesù?|30|20|12|50|Matteo 26:15|Preso dal rimorso, poi le restituì.
Quanti libri ha il Nuovo Testamento?|27|22|24|39|Da Matteo ad Apocalisse|Quattro Vangeli, gli Atti, ventuno lettere e l'Apocalisse.
Per quanti sicli d'argento fu venduto Giuseppe?|20|10|30|40|Genesi 37:28|Dio trasformò in bene il male compiuto dai fratelli.
Quale oggetto custodiva le tavole della legge?|L'arca del patto|Il candelabro|L'altare dei profumi|La mensa dei pani|1 Re 8:9|Era collocata nel luogo santissimo.
Su quali monti si fermò l'arca di Noè?|Ararat|Sinai|Moria|Ebal|Genesi 8:4|Vi si posò nel settimo mese.
Da quale monte Mosè vide la terra promessa?|Nebo|Carmelo|Ermon|Sion|Deuteronomio 34:1-4|La vide da lontano, ma non vi entrò.
Quante volte Naaman si immerse nel Giordano?|7|3|5|10|2 Re 5:14|La sua pelle tornò come quella di un bambino.
Da quale città partì Abramo con suo padre Tera?|Ur|Sichem|Ebron|Betel|Genesi 11:31|Lungo il viaggio si fermarono a Caran.
In quale paese si rifugiò la famiglia di Gesù?|Egitto|Siria|Moab|Fenicia|Matteo 2:13-14|Vi rimase fino alla morte di Erode.
Su quale monte Dio diede la legge a Mosè?|Sinai|Nebo|Carmelo|Sion|Esodo 19:20|Il monte era coperto di fumo.
Quanti libri ha l'Antico Testamento?|39|27|46|36|Da Genesi a Malachia|Con i ventisette del Nuovo formano i sessantasei libri della Bibbia.
Quante pietre scelse Davide dal torrente per affrontare Golia?|5|1|3|7|1 Samuele 17:40|Gliene bastò una.
In quale mare furono travolti i carri del faraone?|Il mar Rosso|Il mar Morto|Il mare di Galilea|Il mar Mediterraneo|Esodo 15:4|Mosè e gli Israeliti cantarono un cantico al Signore.
Che cosa portò la colomba a Noè nel becco?|Una foglia d'olivo|Un ramo di palma|Una spiga|Un fico|Genesi 8:11|Noè capì che le acque erano diminuite.
Quale città fu distrutta insieme a Sodoma?|Gomorra|Gerico|Ninive|Tiro|Genesi 19:24|Lot si rifugiò a Soar.
Quale strumento suonava Davide per calmare Saul?|La cetra|Il flauto|La tromba|I cembali|1 Samuele 16:23|Allora Saul si sentiva sollevato.
Di che cosa era fatto il vestito di Giovanni il battista?|Pelo di cammello|Lana di pecora|Lino|Pelle di leone|Matteo 3:4|Portava anche una cintura di cuoio.
In quale luogo fu crocifisso Gesù?|Golgota|Getsemani|Betania|Siloe|Giovanni 19:17-18|Il nome significa «luogo del teschio».
In quale città Paolo trovò un altare dedicato a un dio sconosciuto?|Atene|Corinto|Roma|Efeso|Atti 17:22-23|Da lì cominciò il suo discorso.
In quale paese fuggì Mosè dopo aver ucciso un Egiziano?|Madian|Moab|Edom|Canaan|Esodo 2:15|Là incontrò la sua futura moglie presso un pozzo.`
]
];

// CHI SONO?. Una per riga: risposta|sbagliata|sbagliata|sbagliata|riferimento|indizio 1 (il più difficile)|…|indizio 5 (il più facile)
const CHI = [
// Le origini
[
// Semplice
`Adamo|Noè|Caino|Abramo|Genesi 2–3|Vivevo in un giardino|Dio mi formò con la polvere della terra|Diedi un nome agli animali|Mia moglie si chiamava Eva|Fui il primo uomo
Eva|Sara|Maria|Rut|Genesi 2–4|Ebbi un figlio di nome Abele|Vivevo nel giardino di Eden|Ascoltai il serpente|Mio marito si chiamava Adamo|Fui la prima donna
Noè|Mosè|Abramo|Giona|Genesi 6–9|Avevo tre figli maschi|Dio mi diede delle misure da rispettare|Vidi piovere per quaranta giorni|Feci entrare gli animali a coppie|Costruii l'arca
Mosè|Davide|Giosuè|Samuele|Esodo 2–20|Da piccolo fui messo in un canestro|Vidi un cespuglio che bruciava senza consumarsi|Parlai molte volte con il faraone|Attraversai il mare all'asciutto|Ricevetti i dieci comandamenti
Abramo|Noè|Mosè|Davide|Genesi 12–21|Lasciai il mio paese|Vivevo in tende|Dio mi fece guardare le stelle|Mia moglie si chiamava Sara|Da vecchio ebbi un figlio, Isacco
Sansone|Davide|Saul|Gedeone|Giudici 13–16|Combattevo contro i Filistei|Uccisi un leone a mani nude|Mi innamorai di Dalila|Ero fortissimo|Persi la forza quando mi tagliarono i capelli`,
// Intermedio
`Isacco|Giacobbe|Ismaele|Esaù|Genesi 21–25|Il mio nome ricorda una risata|Portai la legna su un monte|Mio padre era Abramo|Sposai Rebecca|Ebbi due gemelli, Esaù e Giacobbe
Giacobbe|Isacco|Giuseppe|Beniamino|Genesi 25–35|Dormii con la testa su una pietra|Avevo un fratello gemello|Sognai una scala fino al cielo|Dio mi chiamò anche Israele|Ebbi dodici figli
Aaronne|Giosuè|Caleb|Eli|Esodo 4–32|Sapevo parlare bene|Fui il primo sommo sacerdote d'Israele|Il mio bastone diventò un serpente|Feci il vitello d'oro|Ero il fratello di Mosè
Giosuè|Caleb|Gedeone|Aaronne|Numeri 13; Giosuè 1–6|Esplorai la terra promessa|Dio mi disse di essere forte e coraggioso|Ero stato l'aiutante di Mosè|Attraversai il Giordano con il popolo|Feci marciare Israele intorno a Gerico
Caino|Abele|Set|Cam|Genesi 4|Coltivavo la terra|Ero il fratello maggiore|Portai un'offerta che Dio non gradì|Diventai geloso|Uccisi mio fratello Abele
Saul|Davide|Salomone|Samuele|1 Samuele 9–18|Cercavo le asine di mio padre|Ero più alto di tutti|Mi nascosi tra i bagagli|Diventai geloso di Davide|Fui il primo re d'Israele`,
// Esperto
`Gedeone|Sansone|Barac|Iefte|Giudici 6–8|La mia famiglia era la più povera di Manasse|Ero nascosto in uno strettoio quando un angelo mi chiamò|Mi fu dato anche il nome Ierubbaal|Chiesi un segno con un vello di lana|Vinsi con trecento uomini, trombe e brocche
Salomone|Davide|Roboamo|Ezechia|2 Samuele 12:24-25; 1 Re 3–11|Il profeta Natan mi chiamò anche Iedidia|Mia madre era Bat-Sceba|Ricevetti legname da Chiram, re di Tiro|Una regina venne da lontano a mettermi alla prova|Costruii il tempio di Gerusalemme
Sansone|Gedeone|Iefte|Samgar|Giudici 13–16|Mio padre si chiamava Manoà|Proposi un enigma durante le mie nozze|Trovai del miele nella carcassa di un leone|Uccisi mille uomini con una mascella d'asino|Persi la forza quando mi tagliarono i capelli
Noè|Enoc|Abramo|Set|Genesi 5–9|Mio padre si chiamava Lamec|Piantai una vigna|Dio stabilì con me un patto|Mandai fuori un corvo e una colomba|Costruii un'arca
Mosè|Aaronne|Giosuè|Samuele|Esodo 2–34; Numeri 12:3|Chiamai mio figlio Ghersom|Ero più umile di ogni altro uomo sulla terra|Difesi delle ragazze presso un pozzo in Madian|Avevo un fratello di nome Aaronne|Ricevetti le tavole della legge
Giosuè|Caleb|Mosè|Gedeone|Numeri 13; Giosuè 1–10|Ero della tribù di Efraim|Combattei contro Amalec mentre altri pregavano sul colle|Fui uno dei dodici esploratori|Chiesi al sole di fermarsi|Guidai Israele nella terra promessa`
],
// Sapienza e profeti
[
// Semplice
`Giona|Daniele|Elia|Noè|Giona 1–3|Dio mi mandò in una grande città|Scappai nella direzione opposta|Salii su una nave|Fui gettato in mare|Un grande pesce mi inghiottì
Daniele|Giona|Davide|Sansone|Daniele 1–6|Vivevo lontano dalla mia terra|Spiegavo i sogni ai re|Pregavo tre volte al giorno|Mi accusarono perché pregavo Dio|Passai una notte tra i leoni
Il pesce di Giona|Il serpente|L'asina di Balaam|Il corvo di Noè|Giona 2|Vivevo nel mare|Ubbidii a Dio|Qualcuno pregò dentro di me|Dopo tre giorni lo lasciai sulla spiaggia|Inghiottii un profeta
I leoni della fossa|I corvi di Elia|Le pecore di Davide|I cammelli di Rebecca|Daniele 6|Di solito facciamo paura|Avevamo fame|Un angelo ci chiuse la bocca|Un re venne a guardare all'alba|Non facemmo male a Daniele
Giobbe|Giona|Lot|Esaù|Giobbe 1–42|Vivevo nel paese di Uz|Ero molto ricco|Persi tutto in poco tempo|I miei amici pensavano che fosse colpa mia|Continuai ad adorare Dio anche nel dolore
La fornace ardente|Il pruno ardente|La stella dei magi|La fossa dei leoni|Daniele 3|Ero caldissima|Un re mi fece accendere|Tre giovani furono gettati dentro di me|Non riuscii a bruciarli|Da me uscirono Sadrac, Mesac e Abed-Nego`,
// Intermedio
`Isaia|Geremia|Giona|Amos|Isaia 6–7|Vidi il Signore seduto su un trono alto|Un carbone mi toccò le labbra|Dissi a Dio che poteva mandare me|Annunciai un bambino chiamato Emmanuele|Il mio libro viene subito dopo il Cantico dei cantici
Geremia|Isaia|Ezechiele|Daniele|Geremia 1–38|Dio mi conosceva prima che nascessi|Pensavo di essere troppo giovane|Andai a guardare un vasaio al lavoro|Piansi per il mio popolo|Finii in una cisterna piena di fango
La formica|L'ape|La colomba|La locusta|Proverbi 6:6-8|Sono piccolissima|Non ho un capo che mi comandi|Lavoro molto|Preparo il cibo durante l'estate|I Proverbi dicono al pigro di imparare da me
Ninive|Babilonia|Gerico|Betlemme|Giona 1–4|Ero una città enorme|I miei abitanti si comportavano male|Il mio re si vestì di sacco|Dio mi perdonò|Giona non voleva venire da me
Il libro dei Salmi|Il libro dei Proverbi|Il libro di Giona|Il libro degli Atti|Salmi 1–150|Sono quasi a metà della Bibbia|Contengo gioia, dolore e ringraziamento|Davide scrisse molte delle mie pagine|Ho centocinquanta capitoli|Sono una raccolta di canti e preghiere
Baldassar|Dario|Nabucodonosor|Acab|Daniele 5|Ero re a Babilonia|Organizzai un grande banchetto|Usai le coppe prese dal tempio|Daniele mi spiegò un messaggio misterioso|Vidi una mano scrivere sulla parete`,
// Esperto
`Giona|Naum|Abdia|Osea|Giona 1–4|Sono figlio di Amittai|Pagai il prezzo di un viaggio sbagliato|Dormivo durante una tempesta|Mi arrabbiai per una pianta seccata|Passai tre giorni nel ventre di un pesce
Ezechiele|Geremia|Daniele|Zaccaria|Ezechiele 1–37|Ero un sacerdote, figlio di Buzi|Vivevo tra i deportati presso il fiume Chebar|Mangiai un rotolo dolce come il miele|Fui posto come sentinella per Israele|Vidi delle ossa secche riprendere vita
Daniele|Ezechiele|Geremia|Mardocheo|Daniele 1–6|Chiesi di mangiare legumi e bere acqua|Avevo tre amici coraggiosi|Spiegai a un re il suo sogno|Pregavo con le finestre aperte verso Gerusalemme|Passai una notte tra i leoni
Geremia|Isaia|Ezechiele|Baruc|Geremia 1–38|Venivo da Anatot|Dissi di essere troppo giovane per parlare|Il Signore mi ordinò di non sposarmi|Comprai un campo durante un assedio|Fui calato in una cisterna piena di fango
Giobbe|Eliu|Elifaz|Bildad|Giobbe 1–42|Offrivo sacrifici per i miei figli al mattino presto|Vivevo nel paese di Uz|Maledissi il giorno della mia nascita|Tre amici sedettero con me per sette giorni|Persi tutto, ma non rinnegai Dio
Nabucodonosor|Baldassar|Dario|Ciro|Daniele 2–4|Persi il sonno per colpa di un sogno|Passeggiavo sul palazzo reale vantandomi|Vissi con le bestie e mangiai erba come i buoi|Feci innalzare una grande statua d'oro|Feci accendere una fornace sette volte più calda`
],
// Gesù
[
// Semplice
`Maria|Elisabetta|Marta|Eva|Luca 1–2|Abitavo a Nazaret|Un angelo venne a parlarmi|Andai a trovare Elisabetta|Sposai Giuseppe|Sono la madre di Gesù
Giuseppe|Zaccaria|Simeone|Erode|Matteo 1–2; 13:55; Luca 2:4|Facevo il falegname|Un angelo mi parlò in sogno|Andai a Betlemme per il censimento|Portai la mia famiglia in Egitto|Ero il marito di Maria
I magi|I pastori|I sacerdoti|I pescatori|Matteo 2:1-12|Venivamo dall'oriente|Parlammo con il re Erode|Tornammo a casa per un'altra strada|Seguimmo una stella|Portammo oro, incenso e mirra
I pastori di Betlemme|I magi|I soldati|I discepoli|Luca 2:8-20|Eravamo svegli di notte|Lavoravamo nei campi|Prima avemmo paura, poi tanta gioia|Un angelo ci diede una bella notizia|Corremmo a vedere Gesù nella mangiatoia
Pietro|Giuda|Matteo|Tommaso|Matteo 4:18; 14:29; 26:69-75; Giovanni 1:42|Facevo il pescatore|Mio fratello era Andrea|Gesù mi cambiò nome|Camminai sull'acqua|Dissi tre volte di non conoscere Gesù
Giuda Iscariota|Pietro|Barabba|Pilato|Matteo 26:14-49; Giovanni 12:6|Ero uno dei dodici|Tenevo la borsa dei soldi|Parlai in segreto con i capi dei sacerdoti|Ricevetti trenta monete d'argento|Tradii Gesù con un bacio`,
// Intermedio
`Il re Erode|Pilato|Cesare|Saul|Matteo 2|Regnavo quando nacque Gesù|Dei sapienti vennero a farmi una domanda|Ebbi paura di perdere il trono|Finsi di voler adorare un bambino|Cercai di uccidere il piccolo Gesù
Pilato|Erode|Caiafa|Cornelio|Matteo 27|Ero un governatore romano|Mia moglie fece un brutto sogno|Liberai Barabba|Mi lavai le mani davanti alla folla|Consegnai Gesù perché fosse crocifisso
Bartimeo|Zaccheo|Lazzaro|Malco|Marco 10:46-52|Stavo seduto lungo la strada|Chiedevo l'elemosina vicino a Gerico|Gridai forte e molti mi dissero di tacere|Gettai via il mantello e corsi da Gesù|Ero cieco e tornai a vedere
Il buon Samaritano|Il figlio perduto|Il ricco stolto|Il seminatore|Luca 10:30-37|Sono il personaggio di una parabola|Ero in viaggio|Fasciai delle ferite|Pagai un albergatore|Aiutai un uomo che altri due avevano ignorato
Il figlio perduto|Il buon Samaritano|Il fratello maggiore|Il seminatore|Luca 15:11-32|Volevo vivere lontano da casa|Sprecai tutti i miei soldi|Ebbi tanta fame|Finii a pascolare i maiali|Mio padre mi corse incontro e fece festa
Maria Maddalena|Marta|Elisabetta|Dalila|Luca 8:2; Giovanni 19:25; 20:1-18|Gesù mi aveva liberata dal male|Rimasi vicino alla croce|Andai al sepolcro quando era ancora buio|Scambiai Gesù risorto per il giardiniere|Dissi ai discepoli che avevo visto il Signore`,
// Esperto
`Zaccheo|Matteo|Bartimeo|Nicodemo|Luca 19:1-10|Ero ricco|Abitavo a Gerico|Dirigevo gli esattori delle imposte|Promisi di restituire quattro volte tanto|Salii su un albero perché ero piccolo di statura
Marta|Maria di Betania|Elisabetta|Giovanna|Luca 10:38-42; Giovanni 11|Accolsi Gesù in casa mia|Vivevo a Betania|Confessai che Gesù è il Cristo, il Figlio di Dio|Mio fratello fu risuscitato|Ero presa da molte faccende mentre mia sorella ascoltava
Pietro|Andrea|Giovanni|Giacomo|Giovanni 1:42-44; Matteo 8:14; 14:29; 26:69-75|Ero di Betsaida|Mia suocera fu guarita dalla febbre|Mio fratello mi condusse da Gesù|Camminai sull'acqua|Un gallo mi fece piangere
Giovanni il battista|Elia|Giacomo|Filippo|Luca 1; Matteo 3; 14:1-12|I miei genitori erano anziani|Mi nutrivo di cavallette e miele selvatico|Dissi a un re che la sua unione non era lecita|Fui decapitato in prigione|Battezzai Gesù nel Giordano
Lazzaro|Iairo|Simone il lebbroso|Nicodemo|Giovanni 11–12|Vivevo a Betania|Ero a tavola quando un profumo riempì la casa|I capi volevano far morire anche me|Le mie sorelle mandarono a chiamare Gesù|Uscii dal sepolcro dopo quattro giorni
Tommaso|Filippo|Bartolomeo|Andrea|Giovanni 11:16; 14:5; 20:24-28; 21:2|Ero pronto a morire con Gesù|Dissi a Gesù che non sapevamo la via|Tornai a pescare con Pietro|Mi chiamavano Didimo|Volli vedere il segno dei chiodi`
],
// La chiesa
[
// Semplice
`Paolo|Pietro|Luca|Giuda|Atti 9; 13:9; 27; Filippesi 3:5|Ero un fariseo|Scrissi molte lettere|Feci lunghi viaggi per parlare di Gesù|Sopravvissi a un naufragio|Prima mi chiamavano Saulo
Pietro|Paolo|Stefano|Tommaso|Atti 2–3; 10; 12|Ero stato un pescatore|Andai a casa del centurione Cornelio|Guarii uno zoppo davanti al tempio|Un angelo mi liberò dalla prigione|Parlai alla folla il giorno della Pentecoste
La Bibbia|La sinagoga|L'arca del patto|Il tempio|2 Timoteo 3:16|Molte persone mi hanno scritta|Sono fatta di tanti libri|Parlo di Dio dall'inizio alla fine|Ho un Antico e un Nuovo Testamento|Mi leggete per conoscere la parola di Dio
Lo Spirito Santo|L'angelo Gabriele|Il profeta Elia|Giovanni il battista|Giovanni 14:26; Atti 1:8; 2:1-4|Gesù mi promise ai discepoli|Sono chiamato anche Consolatore|Do forza ai credenti|Arrivai con il rumore di un vento forte|Scesi sui discepoli a Pentecoste
Lo zoppo guarito da Pietro|Il carceriere|Eutico|Zaccheo|Atti 3:1-10|Ogni giorno mi portavano davanti al tempio|Chiedevo l'elemosina|Un apostolo mi disse di non avere né argento né oro|Mi prese per la mano destra|Cominciai a camminare e a saltare
La chiesa|La sinagoga|La città di Roma|L'arca di Noè|Atti 2:42-47; 8:1; 1 Corinzi 12:27|Molti mi perseguitarono|Continuai a crescere|Paolo mi paragona a un corpo|Prego, canto e condivido|Sono l'insieme di tutti i credenti`,
// Intermedio
`Il carceriere di Filippi|Cornelio|Eutico|Anania|Atti 16:23-34|Dovevo sorvegliare due prigionieri|Mi svegliò un terremoto|Vidi le porte aperte ed ebbi paura|Chiesi che cosa fare per essere salvato|Lavai le ferite di Paolo e Sila
Barnaba|Sila|Timoteo|Stefano|Atti 4:36-37; 9:27; 13:2|Venivo da Cipro|Vendetti un campo e donai il denaro|Il mio nome vuol dire figlio di consolazione|Presentai Saulo agli apostoli|Partii con Paolo per il primo viaggio
Cornelio|Pilato|Festo|Il carceriere di Filippi|Atti 10|Vivevo a Cesarea|Pregavo Dio e aiutavo i poveri|Ero un centurione romano|Un angelo mi disse di far chiamare Pietro|Lo Spirito Santo scese in casa mia
Tabita|Lidia|Priscilla|Rode|Atti 9:36-42|Vivevo a Ioppe|Aiutavo i poveri|Cucivo vestiti|Mi ammalai e morii|Pietro pregò e io tornai in vita
Eutico|Timoteo|Stefano|Sila|Atti 20:7-12|Ero un ragazzo di Troas|Era notte e c'erano molte lampade|Ascoltavo un discorso molto lungo|Mi addormentai seduto alla finestra|Caddi dal terzo piano, ma Paolo mi abbracciò
Anania di Damasco|Stefano|Barnaba|Cornelio|Atti 9:10-18|Ero un discepolo di Gesù|Il Signore mi parlò in una visione|Avevo paura di incontrare un uomo|Andai da lui nella via chiamata Diritta|Pregai per Saulo e lui tornò a vedere`,
// Esperto
`Stefano|Filippo|Giacomo|Barnaba|Atti 6–7|Fui scelto tra sette uomini|Ero pieno di grazia e di potenza|Il mio volto sembrò quello di un angelo|Ripercorsi la storia d'Israele davanti al Sinedrio|Fui lapidato mentre pregavo per i miei uccisori
Timoteo|Tito|Sila|Luca|Atti 16:1-3; 2 Timoteo 1:5; 3:15|Mio padre era greco|A Listra parlavano bene di me|Conoscevo le Scritture fin da bambino|Mia madre si chiamava Eunice|Paolo mi scrisse due lettere
Paolo|Pietro|Barnaba|Sila|Filippesi 3:5; Atti 9; 22|Ero della tribù di Beniamino|Fui educato ai piedi di Gamaliele|Ero cittadino romano|Fui calato dalle mura in una cesta|Una luce mi fermò sulla via di Damasco
Lidia|Febe|Priscilla|Tabita|Atti 16:13-15, 40|Venivo da Tiatiri|Temevo già Dio|Ascoltai Paolo vicino a un fiume|Aprii la mia casa a Paolo e ai suoi compagni|Commerciavo in porpora
Filippo l'evangelista|Stefano|Sila|Apollo|Atti 6; 8; 21:8-9|Avevo quattro figlie|Ero uno dei sette scelti per servire alle mense|Annunciai Cristo in Samaria|Un angelo mi mandò sulla strada di Gaza|Battezzai un funzionario etiope
Giovanni l'apostolo|Giacomo|Pietro|Andrea|Giovanni 20:4; Atti 3–4; 12:2; Galati 2:9; Apocalisse 1:9|Ero reputato una colonna della chiesa|Fui arrestato dopo la guarigione di uno zoppo|Mio fratello Giacomo fu ucciso da Erode|Corsi al sepolcro più veloce di Pietro|Ricevetti una rivelazione a Patmos`
],
// I testimoni
[
// Semplice
`Davide|Saul|Sansone|Giuseppe|1 Samuele 16–17; 2 Samuele 5|Ero il più giovane dei miei fratelli|Facevo il pastore|Suonavo la cetra|Diventai re d'Israele|Sconfissi Golia con una fionda
Giuseppe|Beniamino|Davide|Giacobbe|Genesi 37–41|Avevo undici fratelli|Facevo sogni speciali|Ricevetti una veste bellissima|I miei fratelli mi vendettero|Diventai il capo dell'Egitto dopo il faraone
Samuele|Davide|Isacco|Eli|1 Samuele 1–3|Mia madre pregò tanto per avermi|Vivevo nella casa del Signore|Mia madre mi portava ogni anno una piccola tunica|Aiutavo il sacerdote Eli|Da bambino sentii Dio chiamarmi di notte
Golia|Saul|Il faraone|Sansone|1 Samuele 17|Avevo un'armatura pesante|Prendevo in giro l'esercito d'Israele|Ero un Filisteo|Ero un gigante|Davide mi sconfisse con una pietra
Il faraone|Erode|Golia|Nabucodonosor|Esodo 5–14|Vivevo in un palazzo|Avevo molti schiavi|Cambiai idea tante volte|Il mio paese fu colpito da dieci piaghe|Non volevo lasciar partire Israele
Rut|Ester|Sara|Debora|Rut 1–4|Venivo dal paese di Moab|Restai vedova|Raccoglievo spighe nei campi|Sposai Boaz|Non abbandonai mia suocera Naomi`,
// Intermedio
`Ester|Rut|Vasti|Izebel|Ester 2–8|Fui cresciuta da mio cugino|Tenni nascosto il mio popolo|Diventai regina in Persia|Andai dal re senza essere chiamata|Salvai i Giudei dal piano di Aman
Elia|Eliseo|Giona|Samuele|1 Re 17–19; 2 Re 2|Dei corvi mi portarono il cibo|Una vedova mi ospitò|Scappai dalla regina Izebel|Sul Carmelo Dio mandò il fuoco|Salii in cielo in un turbine
Rebecca|Rachele|Sara|Lea|Genesi 24–25|Andavo al pozzo con la mia brocca|Diedi da bere a dei cammelli|Partii per sposare un uomo che non avevo mai visto|Mio marito era Isacco|Ebbi due gemelli, Esaù e Giacobbe
Gionatan|Saul|Absalom|Abner|1 Samuele 18–20|Ero il figlio di un re|Regalai il mio mantello a un amico|Usai delle frecce come segnale|Mio padre era Saul|Fui il migliore amico di Davide
Raab|Dalila|Rut|Debora|Giosuè 2; 6|Vivevo a Gerico|La mia casa era sulle mura|Nascosi due spie sul tetto|Legai una cordicella rossa alla finestra|Io e la mia famiglia fummo salvati
Naaman|Golia|Cornelio|Saul|2 Re 5|Comandavo l'esercito della Siria|Avevo la lebbra|Una ragazzina mi fece conoscere un profeta|All'inizio mi arrabbiai|Guarii dopo sette bagni nel Giordano`,
// Esperto
`Rut|Ester|Naomi|Rachele|Rut 1–4|Ero straniera in Israele|Rimasi vedova|Lasciai il paese di Moab|Spigolai in un campo d'orzo|Sposai Boaz
Giuseppe|Beniamino|Daniele|Mosè|Genesi 30:22-24; 37–50|Mia madre era stata a lungo sterile|Fui accusato ingiustamente e incarcerato|Ebbi due figli: Manasse ed Efraim|Mio padre mi donò una veste speciale|Governai l'Egitto durante la carestia
Ester|Vasti|Rut|Abigail|Ester 2–8|Il mio altro nome era Adassa|Ero orfana di padre e di madre|Mi allevò un mio parente|Feci digiunare il popolo per tre giorni|Diventai regina al posto di Vasti
Samuele|Eli|Natan|Davide|1 Samuele 1–16|Mia madre mi portava ogni anno una piccola tunica|Sentii chiamare il mio nome di notte|Rimproverai un re per il bottino di guerra|Servivo il Signore a Silo|Unsi Saul e Davide
Davide|Saul|Salomone|Gionatan|1 Samuele 16 – 2 Samuele 5|Ero il più giovane di otto fratelli|Portai pani e formaggi al campo di battaglia|Risparmiai un re in una grotta|Suonavo la cetra|Affrontai Golia con una fionda
Esaù|Ismaele|Giacobbe|Labano|Genesi 25–33|Mi chiamarono anche Edom|Ero un esperto cacciatore|Ero molto peloso|Abbracciai mio fratello dopo anni di odio|Vendetti la primogenitura per una minestra`
],
// Luoghi e oggetti
[
// Semplice
`L'arca di Noè|La barca di Pietro|L'arca del patto|La nave di Giona|Genesi 6–8|Sono fatta di legno|Avevo tre piani|Galleggiai per molti giorni|Dentro di me c'erano animali di ogni specie|Mi costruì Noè
La stella dei magi|Il sole|La colonna di fuoco|La luna|Matteo 2:1-10|Brillavo nel cielo|Dei sapienti mi videro in oriente|Li feci partire per un lungo viaggio|Mi fermai sopra il luogo dov'era un bambino|Guidai i magi da Gesù
La croce|L'arca|La mangiatoia|La torre di Babele|Matteo 27:32-35|Ero fatta di legno|Ero molto pesante|Simone di Cirene mi portò|Fui innalzata sul Golgota|Su di me morì Gesù
La fionda di Davide|La spada di Golia|La cetra di Davide|Il bastone di Mosè|1 Samuele 17|Sono piccola|Un pastore mi portava con sé|Lancio pietre|Nessuno pensava che potessi vincere un gigante|Davide mi usò contro Golia
Il giardino di Eden|Il Getsemani|Il deserto|Il monte Sinai|Genesi 2–3|Ero pieno di alberi|Un fiume mi bagnava|Dio passeggiava dentro di me|Un giorno la mia porta fu sorvegliata da angeli|Qui vivevano Adamo ed Eva
La mangiatoia|Il canestro di Mosè|La croce|Il pozzo|Luca 2:7-16|Di solito contengo il cibo degli animali|Mi trovavo a Betlemme|Una notte diventai una culla|Dei pastori vennero da me|Maria mise Gesù dentro di me`,
// Intermedio
`Gerusalemme|Betlemme|Nazaret|Roma|2 Samuele 5:6-9; 2 Cronache 3:1; Matteo 21:10|Davide mi conquistò|Avevo mura e molte porte|Salomone costruì qui il tempio|Gesù entrò da me su un asino|Sono la meta di questo gioco
Nazaret|Betlemme|Gerico|Damasco|Luca 1:26; 4:16; Giovanni 1:46|Ero un villaggio della Galilea|Natanaele pensava che da me non venisse niente di buono|Qui abitava Maria|Qui lavorava Giuseppe il falegname|Qui crebbe Gesù
Il bastone di Mosè|La spada di Golia|La fionda di Davide|Lo scettro del re di Persia|Esodo 4:2-4; 14:16; 17:5-6|Ero un semplice pezzo di legno|Un pastore mi teneva in mano|Diventai un serpente|Colpii una roccia e uscì l'acqua|Fui alzato davanti al mar Rosso
La manna|Le quaglie|Il miele|I pani d'orzo|Esodo 16|Comparivo al mattino|Ero bianca|Avevo un sapore dolce|Quasi sempre marcivo il giorno dopo|Nutrii Israele nel deserto per quarant'anni
Il mar Rosso|Il Giordano|Il mar Morto|Il mare di Galilea|Esodo 14|Il popolo si spaventò davanti a me|Un forte vento soffiò tutta la notte|Mi divisi in due muri d'acqua|Israele passò all'asciutto|Coprii i carri del faraone
La torre di Babele|Le mura di Gerico|Il tempio di Salomone|L'arca di Noè|Genesi 11:1-9|Ero fatta di mattoni|Dovevo arrivare fino al cielo|Chi mi costruiva voleva diventare famoso|Non fui mai finita|Qui Dio confuse le lingue`,
// Esperto
`Il Giordano|Il Nilo|L'Eufrate|Il Chison|2 Re 2; 5; 6; Giosuè 3; Matteo 3|Elia mi colpì con il suo mantello|Un'ascia di ferro galleggiò su di me|Mi fermai davanti ai sacerdoti con l'arca|Naaman si immerse in me sette volte|Gesù fu battezzato nelle mie acque
Betlemme|Nazaret|Ebron|Betania|Genesi 35:19; Rut 1; 1 Samuele 16; Matteo 2|Ero chiamata anche Efrata|Rachele fu sepolta sulla strada che porta a me|Qui tornò Naomi dal paese di Moab|Qui Samuele unse Davide|Qui nacque Gesù
Gerico|Ai|Ebron|Betel|Deuteronomio 34:3; Giosuè 2; 6; 2 Re 2:18-22; Luca 19:1|Sono chiamata città delle palme|Eliseo risanò le mie acque|Zaccheo viveva qui|Raab nascose qui due spie|Le mie mura crollarono al suono delle trombe
Il mare di Galilea|Il mar Morto|Il mar Rosso|Il Giordano|Luca 5:1; Giovanni 6:1; 21:1-11; Matteo 4:18; 8:24-26; 14:25|Mi chiamano anche lago di Gennesaret|Ho anche il nome di Tiberiade|Qui gettavano le reti Simone e Andrea|Una mia tempesta si calmò con una parola|Gesù camminò su di me
L'arca di Noè|L'arca del patto|Il tabernacolo|Il canestro di Mosè|Genesi 6–8|Ero lunga trecento cubiti|Fui spalmata di pece|Avevo tre piani|Mi fermai sui monti di Ararat|Ospitai animali di ogni specie
Il Sinai|Il Nebo|Il Carmelo|Il Tabor|Esodo 19; 34; 1 Re 19|Nessuno doveva toccarmi, pena la morte|Mi chiamo anche Oreb|Elia camminò quaranta giorni per arrivare da me|Fui coperto di fumo e tremai|Su di me Dio diede la legge`
]
];

// METTI IN ORDINE. Una per riga: consegna|riferimento|primo|secondo|terzo|quarto
const ORDINE = [
// Le origini
[
// Semplice
`Dal primo all'ultimo avvenimento|Genesi 1–7|Dio crea il mondo|Adamo ed Eva lasciano il giardino|Noè costruisce l'arca|Arriva il diluvio
La storia di Noè, dall'inizio alla fine|Genesi 6–9|Noè costruisce l'arca|Entrano gli animali|Piove per quaranta giorni|Appare l'arco nelle nuvole
La storia di Mosè, dall'inizio alla fine|Esodo 2–14|Mosè è nel canestro|Mosè vede il pruno ardente|Arrivano le dieci piaghe|Il mare si apre
Nel giardino di Eden, dal primo all'ultimo avvenimento|Genesi 2–3|Dio forma Adamo|Dio crea Eva|Adamo ed Eva mangiano il frutto|Devono lasciare il giardino
La presa di Gerico, dall'inizio alla fine|Giosuè 6|Israele fa un giro al giorno per sei giorni|Il settimo giorno fa sette giri|Il popolo grida forte|Le mura crollano
I personaggi, dal più antico al più recente|Genesi 2; 6; 12; Esodo 2|Adamo|Noè|Abramo|Mosè`,
// Intermedio
`Dal bisnonno al pronipote|Genesi 21:3; 25:26; 30:23-24|Abramo|Isacco|Giacobbe|Giuseppe
I re, dal primo all'ultimo|1 Samuele 10; 2 Samuele 5; 1 Re 1; 12|Saul|Davide|Salomone|Roboamo
Dal primo all'ultimo avvenimento|Esodo 12–20|La notte della Pasqua|Il mare si apre|Arriva la manna|Dio dà i dieci comandamenti
Davide e Golia, dall'inizio alla fine|1 Samuele 17|Davide porta il cibo ai fratelli|Rifiuta l'armatura di Saul|Sceglie cinque pietre|Colpisce il gigante
La vita di Abramo, dal primo all'ultimo avvenimento|Genesi 12–22|Lascia il suo paese|Conta le stelle del cielo|Nasce Isacco|Sale su un monte con Isacco
Una moglie per Isacco, dall'inizio alla fine|Genesi 24|Il servo parte con i cammelli|Prega vicino al pozzo|Rebecca gli dà da bere|Isacco sposa Rebecca`,
// Esperto
`Dal primo all'ultimo avvenimento|Genesi 6–12|Il diluvio|La torre di Babele|La chiamata di Abramo|Il viaggio di Abramo in Egitto
Dal primo all'ultimo avvenimento|Esodo 3–20|Il pruno ardente|La notte della Pasqua|Il passaggio del mare|I dieci comandamenti
Dal primo all'ultimo avvenimento|Genesi 4–8|Caino uccide Abele|Enoc è preso da Dio|Noè costruisce l'arca|La colomba torna con una foglia d'olivo
Dal primo all'ultimo avvenimento|Esodo 14–40|Il passaggio del mare|La prima manna|Il vitello d'oro|Il tabernacolo è completato
Dal primo all'ultimo avvenimento|Esodo 1–14|Il faraone opprime Israele|Mosè è salvato dalle acque|Mosè vede il pruno ardente|Israele attraversa il mare
Dal primo all'ultimo avvenimento|Giosuè 2–6|Raab nasconde le spie|Israele attraversa il Giordano|Israele celebra la Pasqua a Ghilgal|Cadono le mura di Gerico`
],
// Sapienza e profeti
[
// Semplice
`La storia di Giona, dall'inizio alla fine|Giona 1–3|Scappa su una nave|È gettato in mare|Un pesce lo inghiottisce|Predica a Ninive
Daniele e i leoni, dall'inizio alla fine|Daniele 6|Il re firma un divieto|Daniele continua a pregare|È gettato tra i leoni|Il re lo trova vivo
Tre amici nella fornace, dall'inizio alla fine|Daniele 3|Il re innalza una statua|I tre non si inchinano|Sono gettati nel fuoco|Escono sani e salvi
La storia di Giobbe, dall'inizio alla fine|Giobbe 1–42|È ricco e felice|Perde tutto|Arrivano i suoi amici|Dio lo benedice di nuovo
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Genesi|Salmi|Daniele|Matteo
Giona e la pianta, dall'inizio alla fine|Giona 4:5-11|Giona esce dalla città|Una pianta gli fa ombra|Un verme rovina la pianta|Dio gli insegna la misericordia`,
// Intermedio
`I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Proverbi|Isaia|Daniele|Giona
Daniele e il cibo del re, dall'inizio alla fine|Daniele 1|Daniele è portato a Babilonia|Chiede di mangiare legumi|Fa una prova di dieci giorni|Sta meglio degli altri giovani
Il banchetto di Baldassar, dall'inizio alla fine|Daniele 5|Il re beve dalle coppe del tempio|Una mano scrive sulla parete|I saggi non sanno leggere la scritta|Daniele spiega il messaggio
La visione di Isaia, dall'inizio alla fine|Isaia 6|Vede il Signore sul trono|Un carbone gli tocca le labbra|Dio chiede chi mandare|Isaia si offre di andare
Ninive si pente, dall'inizio alla fine|Giona 3|Giona entra in città|Annuncia il messaggio di Dio|Gli abitanti digiunano|Dio perdona la città
Geremia nella cisterna, dall'inizio alla fine|Geremia 38:1-13|I capi si lamentano di Geremia|È calato nel fango|Un uomo chiede al re di aiutarlo|È tirato su con delle corde`,
// Esperto
`Dal primo all'ultimo avvenimento|Giona 1–4|Giona viene gettato in mare|Prega dal ventre del pesce|Predica a Ninive|Si adira per la pianta seccata
Dal primo all'ultimo avvenimento|Daniele 1–6|Daniele rifiuta i cibi del re|Interpreta il sogno della statua|Legge la scritta sulla parete|È gettato nella fossa dei leoni
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Giobbe|Salmi|Proverbi|Ecclesiaste
La visione delle ossa secche, dall'inizio alla fine|Ezechiele 37:7-10|Le ossa si accostano|Ricevono muscoli e carne|Si coprono di pelle|Lo spirito entra e rivivono
La fuga di Giona, dall'inizio alla fine|Giona 1|Giona sale sulla nave|Si scatena una tempesta|I marinai tirano a sorte|Giona è gettato in mare
La prova della fornace, dall'inizio alla fine|Daniele 3|Il re innalza una statua d'oro|Tre giovani rifiutano di adorarla|I tre sono gettati nel fuoco|Il re vede quattro uomini nella fornace`
],
// Gesù
[
// Semplice
`La nascita di Gesù, dall'inizio alla fine|Luca 1–2|L'angelo parla a Maria|Maria e Giuseppe vanno a Betlemme|Nasce Gesù|Arrivano i pastori
La vita di Gesù, dal primo all'ultimo avvenimento|Matteo 2–27|Nasce a Betlemme|È battezzato nel Giordano|Entra a Gerusalemme su un asino|Muore sulla croce
Gli ultimi giorni di Gesù, dal primo all'ultimo avvenimento|Matteo 26–28|L'ultima cena|L'arresto|La croce|La risurrezione
La pecora perduta, dall'inizio alla fine|Luca 15:4-6|Una pecora si perde|Il pastore la cerca|La porta a casa sulle spalle|Fa festa con gli amici
La tempesta calmata, dall'inizio alla fine|Marco 4:35-39|Gesù sale sulla barca|Si alza una tempesta|I discepoli lo svegliano|Il mare si calma
Pani e pesci, dall'inizio alla fine|Giovanni 6:5-13|Arriva una grande folla|Un ragazzo ha pani e pesci|Gesù ringrazia e li distribuisce|Avanzano dodici ceste`,
// Intermedio
`Il viaggio dei magi, dall'inizio alla fine|Matteo 2:1-12|Vedono la stella|Parlano con Erode|Offrono i loro doni|Tornano per un'altra strada
Lazzaro, dall'inizio alla fine|Giovanni 11|Lazzaro si ammala|Gesù arriva a Betania|Gesù piange|Lazzaro esce dal sepolcro
Pietro nella notte dell'arresto, dall'inizio alla fine|Matteo 26:33-75|Promette di non abbandonare Gesù|Si addormenta nel Getsemani|Dice di non conoscere Gesù|Sente il gallo e piange
Gesù cammina sull'acqua, dall'inizio alla fine|Matteo 14:22-31|I discepoli partono in barca|Vedono qualcuno camminare sull'acqua|Pietro scende dalla barca|Gesù lo afferra per la mano
La vita di Gesù, dal primo all'ultimo avvenimento|Luca 2–4|Nasce a Betlemme|A dodici anni resta nel tempio|È battezzato|È tentato nel deserto
Sulla strada di Emmaus, dall'inizio alla fine|Luca 24:13-35|Due discepoli camminano tristi|Gesù si avvicina e non lo riconoscono|Gesù spezza il pane|I due tornano di corsa a Gerusalemme`,
// Esperto
`Dal primo all'ultimo avvenimento|Matteo 3–21|Il battesimo di Gesù|La tentazione nel deserto|La trasfigurazione|L'ingresso a Gerusalemme
La parabola dei due figli, dall'inizio alla fine|Luca 15:11-32|Il figlio chiede la sua parte|Sperpera i suoi beni|Pascola i porci|Il padre gli corre incontro
Dal primo all'ultimo avvenimento|Matteo 2|I magi adorano il bambino|La famiglia fugge in Egitto|Erode muore|La famiglia va ad abitare a Nazaret
La parabola del buon Samaritano, dall'inizio alla fine|Luca 10:30-34|Un uomo è assalito dai briganti|Passa un sacerdote|Passa un Levita|Un Samaritano si ferma
La passione di Gesù, dal primo all'ultimo avvenimento|Matteo 26–27|Gesù è arrestato|Gesù è condotto da Pilato|Gesù è crocifisso|Gesù è deposto nel sepolcro
L'incontro con Zaccheo, dall'inizio alla fine|Luca 19:1-10|Zaccheo sale su un sicomoro|Gesù alza gli occhi e lo chiama|Zaccheo accoglie Gesù con gioia|Zaccheo promette di restituire`
],
// La chiesa
[
// Semplice
`Dal primo all'ultimo avvenimento|Atti 1–9|Gesù sale al cielo|Scende lo Spirito Santo|Pietro guarisce uno zoppo|Saulo incontra Gesù
Saulo cambia vita, dall'inizio alla fine|Atti 9:1-18|Va verso Damasco|Vede una grande luce|Resta cieco per tre giorni|Anania prega per lui
Paolo e Sila in prigione, dall'inizio alla fine|Atti 16:23-34|Sono messi in prigione|Cantano di notte|Arriva un terremoto|Il carceriere crede
I Vangeli, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Matteo|Marco|Luca|Giovanni
Lo zoppo guarito, dall'inizio alla fine|Atti 3:1-8|Chiede l'elemosina|Pietro dice di non avere denaro|Pietro lo prende per mano|Lo zoppo cammina e salta
Paolo verso Roma, dall'inizio alla fine|Atti 27–28|Paolo sale su una nave|Arriva la tempesta|La nave si rompe|Paolo arriva a Roma`,
// Intermedio
`Pietro e Cornelio, dall'inizio alla fine|Atti 10|Un angelo parla a Cornelio|Pietro vede un lenzuolo pieno di animali|Pietro entra in casa di Cornelio|Lo Spirito Santo scende su tutti
Il giovane Eutico, dall'inizio alla fine|Atti 20:7-12|Paolo parla fino a mezzanotte|Eutico si addormenta|Cade dalla finestra|Torna in vita
Paolo a Malta, dall'inizio alla fine|Atti 28:1-8|Gli abitanti accendono un fuoco|Una vipera si attacca alla mano di Paolo|Paolo la scuote nel fuoco|Paolo guarisce il padre di Publio
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Marco|Atti|Galati|Giacomo
La storia di Tabita, dall'inizio alla fine|Atti 9:36-41|Tabita aiuta i poveri|Si ammala e muore|Pietro prega accanto a lei|Tabita apre gli occhi
La Pentecoste, dall'inizio alla fine|Atti 2|Si sente un vento forte|I discepoli parlano in altre lingue|Pietro parla alla folla|Circa tremila persone credono`,
// Esperto
`Dal primo all'ultimo avvenimento|Atti 1–9|L'ascensione|La Pentecoste|La morte di Stefano|La conversione di Saulo
Paolo a Filippi, dal primo all'ultimo avvenimento|Atti 16:14-34|Lidia crede|Una serva è liberata da uno spirito|Paolo e Sila sono in prigione|Il carceriere crede
Dal primo all'ultimo avvenimento|Atti 1–5|Mattia è scelto|Scende lo Spirito Santo|Pietro guarisce uno zoppo|Anania e Saffira mentono
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Atti|Romani|Ebrei|Apocalisse
Pietro liberato, dall'inizio alla fine|Atti 12:4-14|Pietro è messo in prigione|Un angelo lo sveglia|La porta di ferro si apre|Rode riconosce la sua voce
Filippo e l'Etiope, dall'inizio alla fine|Atti 8:26-39|Filippo va sulla strada di Gaza|Filippo sente leggere Isaia|Filippo gli annuncia Gesù|L'Etiope è battezzato`
],
// I testimoni
[
// Semplice
`La vita di Davide, dal primo all'ultimo avvenimento|1 Samuele 16 – 2 Samuele 5|È un pastore|Sconfigge Golia|Scappa da Saul|Diventa re
I personaggi, dal più antico al più recente|Genesi 6; 1 Samuele 16; Matteo 1; Atti 9|Noè|Davide|Gesù|Paolo
Samuele di notte, dall'inizio alla fine|1 Samuele 3:4-10|Samuele si sente chiamare|Corre da Eli|Eli capisce che è Dio|Samuele risponde a Dio
Caino e Abele, dall'inizio alla fine|Genesi 4:1-8|Nascono due fratelli|Portano le loro offerte|Caino diventa geloso|Caino uccide Abele
La vita di Pietro, dal primo all'ultimo avvenimento|Matteo 4; 14; 26; Atti 2|Lascia le reti|Cammina sull'acqua|Dice di non conoscere Gesù|Parla a Pentecoste
La vita di Mosè, dal primo all'ultimo avvenimento|Esodo 2–20|È messo in un canestro|Scappa dall'Egitto|Parla al faraone|Riceve i dieci comandamenti`,
// Intermedio
`La storia di Giuseppe, dall'inizio alla fine|Genesi 37–42|Riceve la veste speciale|È venduto dai fratelli|Spiega i sogni del faraone|Rivede i fratelli
Naaman, dall'inizio alla fine|2 Re 5:1-14|Una ragazzina parla del profeta|Eliseo gli fa dire di lavarsi|Naaman si arrabbia|Si immerge sette volte e guarisce
Elia sul Carmelo, dall'inizio alla fine|1 Re 18:21-38|Elia sfida i profeti di Baal|I profeti di Baal gridano invano|Elia fa versare acqua sull'altare|Scende il fuoco dal cielo
La vita di Giacobbe, dal primo all'ultimo avvenimento|Genesi 27–33|Prende la benedizione di Esaù|Sogna una scala|Sposa Rachele|Fa pace con Esaù
La storia di Saul, dal primo all'ultimo avvenimento|1 Samuele 9–18|Cerca le asine del padre|È unto da Samuele|È presentato come re al popolo|Diventa geloso di Davide
La storia di Gedeone, dall'inizio alla fine|Giudici 6–7|Un angelo lo chiama|Chiede un segno con la lana|Resta con trecento uomini|Vince con trombe e brocche`,
// Esperto
`La vita di Davide, dal primo all'ultimo avvenimento|1 Samuele 16 – 2 Samuele 5|È unto da Samuele|Affronta Golia|Diventa re a Ebron|Conquista Gerusalemme
La vita di Mosè, dal primo all'ultimo avvenimento|Esodo 2–19|È salvato dalle acque|Fugge in Madian|Affronta il faraone|Incontra il suocero nel deserto
La storia di Ester, dall'inizio alla fine|Ester 2–7|Ester diventa regina|Aman ottiene un decreto contro i Giudei|Ester invita il re a un banchetto|Aman è appeso alla forca
La vita di Sansone, dal primo all'ultimo avvenimento|Giudici 14–16|Uccide un leone|Propone un enigma|È tradito da Dalila|Fa crollare la casa sui Filistei
La storia di Rut, dall'inizio alla fine|Rut 1–4|Rut segue Naomi|Rut spigola nei campi|Rut va all'aia di Boaz|Nasce Obed
L'infanzia di Samuele, dall'inizio alla fine|1 Samuele 1–3|Anna prega a Silo|Nasce Samuele|Samuele è affidato a Eli|Dio chiama Samuele di notte`
],
// Luoghi e oggetti
[
// Semplice
`Che cosa creò Dio, dal primo al sesto giorno|Genesi 1|La luce|Il mare e la terra|I pesci e gli uccelli|L'uomo e la donna
Dal numero più piccolo al più grande|Genesi 25:24; Esodo 34:28; Matteo 10:2; Genesi 7:12|I figli gemelli di Isacco|I comandamenti|Gli apostoli|I giorni di pioggia del diluvio
Dal numero più piccolo al più grande|Matteo 2:11; Esodo 20:9-10; Genesi 35:22|I doni dei magi|I Vangeli|I giorni della settimana|I figli di Giacobbe
Dall'animale più piccolo al più grande|Proverbi 6:6; Genesi 8:8; Numeri 22:28; Giona 2|La formica dei Proverbi|La colomba di Noè|L'asina di Balaam|Il grande pesce di Giona
I primi libri della Bibbia, nell'ordine|Indice della Bibbia|Genesi|Esodo|Levitico|Numeri
Le nozze di Cana, dall'inizio alla fine|Giovanni 2:1-10|Il vino finisce|I servi riempiono i recipienti|L'acqua diventa vino|Il maestro di tavola lo assaggia`,
// Intermedio
`Dal numero più piccolo al più grande|1 Samuele 17:40; Luca 17:12; 15:4; Giudici 7:7|Le pietre scelte da Davide|I lebbrosi guariti insieme|Le pecore del pastore|Gli uomini di Gedeone
I libri, nell'ordine in cui si trovano nella Bibbia|Indice della Bibbia|Giosuè|Rut|Ester|Salmi
Il viaggio d'Israele, dalla prima all'ultima tappa|Esodo 12–19; Giosuè 3|L'Egitto|Il mar Rosso|Il monte Sinai|Il fiume Giordano
I luoghi della vita di Gesù, dal primo all'ultimo|Matteo 2; 21|Betlemme|L'Egitto|Nazaret|Gerusalemme
Il vitello d'oro, dall'inizio alla fine|Esodo 24–34|Mosè sale sul monte|Il popolo fa un vitello d'oro|Mosè spezza le tavole|Dio scrive altre tavole
Dal più antico al più recente|Genesi 6; 11; 1 Re 6; Luca 2|L'arca di Noè|La torre di Babele|Il tempio di Salomone|La mangiatoia di Gesù`,
// Esperto
`I giorni della creazione, nell'ordine|Genesi 1|La luce|L'asciutto e le piante|Sole, luna e stelle|Pesci e uccelli
Dal numero più piccolo al più grande|Esodo 7–12; Luca 6:13|I Vangeli|Le piaghe d'Egitto|Gli apostoli|I libri del Nuovo Testamento
Dal numero più piccolo al più grande|Matteo 12:40; Apocalisse 1:11; Genesi 49:28|I giorni di Giona nel pesce|I libri di Mosè|Le chiese dell'Apocalisse|Le tribù d'Israele
Le piaghe d'Egitto, dalla prima all'ultima|Esodo 7–12|L'acqua mutata in sangue|Le zanzare|Le locuste|La morte dei primogeniti
Dal numero più piccolo al più grande|Esodo 34:28-29; Genesi 49:28; 7:12|Le tavole della legge|I comandamenti|Le tribù d'Israele|I giorni di pioggia del diluvio
Dal numero più piccolo al più grande|Giovanni 6:9-13; 2:6; Matteo 15:37|I pani d'orzo del ragazzo|I recipienti di Cana|I panieri avanzati dopo i quattromila|Le ceste avanzate dopo i cinquemila`
]
];

// TROVA L'INTRUSO. Una per riga: intruso|altro|altro|altro|riferimento|perché
const INTRUSO = [
// Le origini
[
// Semplice
`Pietro|Adamo|Eva|Abele|Matteo 4:18; Genesi 2–4|Pietro visse al tempo di Gesù; gli altri vissero all'inizio del mondo.
La torre di Babele|Il sole|Il mare|Gli animali|Genesi 1; 11:4|La torre la costruirono gli uomini; tutto il resto lo creò Dio.
Golia|Mosè|Aaronne|Giosuè|1 Samuele 17:4; Esodo 4:14; Giosuè 1:1-2|Golia era un nemico di Israele; gli altri guidarono il popolo di Dio.
Noè|Saul|Davide|Salomone|Genesi 6:9; 1 Samuele 10:24; 2 Samuele 5:3; 1 Re 1:39|Gli altri furono re d'Israele; Noè no.
Marco|Genesi|Esodo|Numeri|Marco 1:1|Marco è un Vangelo del Nuovo Testamento; gli altri libri sono nell'Antico.
La spada|Il legno|La pioggia|La colomba|Genesi 6:14; 7:12; 8:8|Gli altri fanno parte della storia di Noè.`,
// Intermedio
`Il terremoto|Le rane|La grandine|Le locuste|Esodo 8–10|Gli altri sono piaghe d'Egitto.
Davide|Abramo|Isacco|Giacobbe|1 Samuele 16:13; Genesi 21:3; 25:26|Gli altri sono padre, figlio e nipote; Davide visse molto tempo dopo.
Dalila|Sara|Rebecca|Rachele|Giudici 16:4; Genesi 17:15; 24:67; 29:28|Le altre sono le mogli di Abramo, Isacco e Giacobbe; Dalila ingannò Sansone.
Elia|Gedeone|Sansone|Debora|1 Re 17:1; Giudici 4:4; 6:12; 16:31|Gli altri furono giudici d'Israele; Elia era un profeta.
Viaggiare lontano|Onorare i genitori|Non rubare|Non uccidere|Esodo 20:12-15|Gli altri fanno parte dei dieci comandamenti.
Ismaele|Giuseppe|Beniamino|Giuda|Genesi 16:15; 35:23-24|Gli altri sono figli di Giacobbe; Ismaele era figlio di Abramo.`,
// Esperto
`Neemia|Saul|Ezechia|Giosia|Neemia 1–2|Gli altri furono re; Neemia fu coppiere e poi governatore.
Set|Sem|Cam|Iafet|Genesi 5:3; 5:32|Gli altri sono figli di Noè; Set era figlio di Adamo.
Giosuè|Genesi|Levitico|Numeri|Giosuè 1:1|Gli altri sono tra i cinque libri di Mosè; Giosuè viene subito dopo.
Izebel|Sara|Rebecca|Rachele|1 Re 16:31; Genesi 17:15; 24:67; 29:28|Le altre furono mogli dei patriarchi; Izebel era moglie del re Acab.
Esaù|Ruben|Giuda|Levi|Genesi 25:25; 35:23|Gli altri erano figli di Giacobbe; Esaù era suo fratello.
Davide|Gedeone|Sansone|Debora|Giudici 4:4; 8:28; 16:31; 2 Samuele 5:3|Gli altri furono giudici d'Israele; Davide fu re.`
],
// Sapienza e profeti
[
// Semplice
`Il faraone|Daniele|I leoni|Il re Dario|Esodo 5:1; Daniele 6|Gli altri fanno parte della storia della fossa dei leoni.
Il cammello|La nave|Il grande pesce|La tempesta|Giona 1–2|Gli altri fanno parte della storia di Giona.
Noè|Giona|Isaia|Daniele|Genesi 6:9; Isaia 1:1; Daniele 1:6; Giona 1:1|Gli altri danno il nome a un libro della Bibbia; Noè no.
Matteo|Salmi|Proverbi|Isaia|Matteo 1:1|Matteo è nel Nuovo Testamento; gli altri libri sono nell'Antico.
Golia|Sadrac|Mesac|Abed-Nego|1 Samuele 17:4; Daniele 3:23|Gli altri furono gettati nella fornace per la loro fede.
Il lupo|Il pastore|I verdi pascoli|Le acque calme|Isaia 11:6; Salmo 23:1-2|Gli altri sono nel Salmo 23; il lupo no.`,
// Intermedio
`Pietro|Isaia|Geremia|Ezechiele|Matteo 10:2; Isaia 1:1; Geremia 1:1; Ezechiele 1:3|Gli altri furono profeti dell'Antico Testamento; Pietro era un apostolo.
Gerico|Ninive|Tarsis|Ioppe|Giosuè 6:1; Giona 1:2-3|Gli altri luoghi sono nella storia di Giona.
Rut|Giona|Amos|Osea|Rut 1:1; Giona 1:1; Amos 1:1; Osea 1:1|Gli altri sono libri di profeti; quello di Rut racconta la storia di una famiglia.
La fionda|Il banchetto|La mano|La parete|1 Samuele 17:40; Daniele 5:1-5|Gli altri fanno parte della storia di Baldassar.
Mosè|Giobbe|Elifaz|Bildad|Esodo 3:1; Giobbe 2:11|Gli altri sono nella storia di Giobbe: Elifaz e Bildad erano suoi amici.
La pigrizia|La saggezza|La giustizia|L'umiltà|Proverbi 6:9-11; 11:2; 16:16; 21:3|I Proverbi lodano le altre e mettono in guardia dalla pigrizia.`,
// Esperto
`Mardocheo|Sadrac|Mesac|Abed-Nego|Daniele 3; Ester 2:7|Gli altri furono gettati nella fornace; Mardocheo era il parente di Ester.
Elia|Amos|Gioele|Naum|1 Re 17|Gli altri danno il nome a un libro della Bibbia; Elia no.
Giona|Isaia|Geremia|Ezechiele|Giona 1:1|Gli altri sono tra i profeti maggiori; Giona è tra i dodici minori.
Atti|Salmi|Proverbi|Ecclesiaste|Atti 1:1|Gli altri sono libri poetici dell'Antico Testamento; Atti racconta la chiesa.
Proverbi|Osea|Gioele|Amos|Proverbi 1:1; Osea 1:1; Gioele 1:1; Amos 1:1|Gli altri sono libri profetici; Proverbi è un libro di sapienza.
Daniele|Sadrac|Mesac|Abed-Nego|Daniele 3:20; 6:16|Gli altri furono gettati nella fornace; Daniele nella fossa dei leoni.`
],
// Gesù
[
// Semplice
`Golia|Pietro|Giovanni|Giacomo|1 Samuele 17:4; Matteo 10:2|Gli altri sono apostoli di Gesù; Golia era un gigante.
Mosè|Maria|Giuseppe|I pastori|Esodo 2:10; Luca 2:16|Gli altri erano a Betlemme quando nacque Gesù.
Un palazzo|Una mangiatoia|Una stella|Gli angeli|Luca 2:7-13; Matteo 2:9|Gli altri fanno parte della nascita di Gesù, che non nacque in un palazzo.
Aprire il mare|Calmare la tempesta|Ridare la vista|Moltiplicare i pani|Esodo 14:21; Marco 4:39; 6:41; 10:52|Gli altri sono miracoli di Gesù; il mare si aprì al tempo di Mosè.
Babele|Betlemme|Nazaret|Gerusalemme|Genesi 11:9; Matteo 2:1, 23; 21:10|Gli altri sono luoghi della vita di Gesù.
Una corona d'oro|Una croce|Dei chiodi|Una corona di spine|Giovanni 19:2, 17; 20:25|Gli altri fanno parte della morte di Gesù: i soldati gli misero spine, non oro.`,
// Intermedio
`Zaccheo|Marta|Maria|Lazzaro|Luca 19:1-2; Giovanni 11:1|Gli altri erano fratelli e vivevano a Betania; Zaccheo abitava a Gerico.
Il gigante Golia|Il seminatore|Il buon Samaritano|Il figlio perduto|1 Samuele 17:4; Matteo 13:3; Luca 10:33; 15:24|Gli altri sono personaggi delle parabole di Gesù.
Il forte guerriero|Il pane della vita|Il buon pastore|La luce del mondo|Giovanni 6:35; 8:12; 10:11|Con gli altri nomi Gesù parlò di sé.
Daniele|Andrea|Tommaso|Matteo|Daniele 1:6; Matteo 10:2-3|Gli altri furono apostoli; Daniele visse molto prima di Gesù.
Barnaba|Pilato|Caiafa|Barabba|Atti 4:36; Matteo 26:57; 27:2, 16|Gli altri compaiono nel processo di Gesù.
Vendicarsi|Perdonare|Pregare|Amare i nemici|Matteo 5:38-44; 6:9-14|Gesù insegnò le altre cose e disse di non vendicarsi.`,
// Esperto
`Nicodemo|Andrea|Filippo|Bartolomeo|Matteo 10:2-4|Gli altri erano tra i dodici apostoli; Nicodemo no.
Nardo|Oro|Incenso|Mirra|Matteo 2:11; Marco 14:3|Gli altri sono i doni dei magi; con il nardo Gesù fu unto a Betania.
Stefano|Pietro|Giacomo|Giovanni|Matteo 17:1; Atti 6:5|Gli altri salirono con Gesù sul monte della trasfigurazione.
La manna|L'acqua cambiata in vino|I pani moltiplicati|La pesca abbondante|Esodo 16:31; Giovanni 2:9; 6:11; Luca 5:6|Gli altri sono miracoli di Gesù; la manna fu data al tempo di Mosè.
Barabba|Andrea|Filippo|Tommaso|Matteo 10:2-3; 27:16|Gli altri erano apostoli.
Una spada|Una moneta|Una pecora|Un figlio|Luca 15:4-24|Gli altri sono perduti e ritrovati nelle parabole di Luca 15.`
],
// La chiesa
[
// Semplice
`Noè|Paolo|Sila|Barnaba|Genesi 6:9; Atti 13:2; 15:40|Gli altri viaggiarono per parlare di Gesù.
Un gigante|Una tempesta|Una nave|Un'isola|1 Samuele 17:4; Atti 27:18-41; 28:1|Gli altri fanno parte del naufragio di Paolo.
La rabbia|L'amore|La gioia|La pace|Galati 5:20-22|Gli altri sono frutto dello Spirito.
Genesi|Atti|Romani|Apocalisse|Genesi 1:1; Atti 1:1; Romani 1:1; Apocalisse 1:1|Genesi è nell'Antico Testamento; gli altri libri sono nel Nuovo.
Litigare|Pregare|Stare insieme|Condividere|Atti 2:42-46|I primi cristiani facevano volentieri le altre cose.
Il faraone|Paolo|Pietro|Stefano|Esodo 5:1; Atti 2:14; 6:8-10; 13:9|Gli altri parlarono a molti di Gesù.`,
// Intermedio
`L'arco|Lo scudo|L'elmo|La spada|Efesini 6:16-17|Gli altri fanno parte dell'armatura di Dio.
Gerico|Efeso|Corinto|Filippi|Giosuè 6:1; Atti 16:12; 18:1; 19:1|Nelle altre città Paolo annunciò il Vangelo, secondo gli Atti.
Zaccheo|Cornelio|Lidia|Tabita|Luca 19:2; Atti 9:36; 10:1; 16:14|Gli altri compaiono negli Atti; Zaccheo è nel Vangelo di Luca.
Rut|Corinzi|Galati|Efesini|Rut 1:4; 1 Corinzi 1:2; Galati 1:2; Efesini 1:1|Le altre sono lettere di Paolo.
L'invidia|La fede|La speranza|L'amore|1 Corinzi 13:4, 13|Paolo dice che le altre tre durano.
Giuda Iscariota|Luca|Timoteo|Sila|Matteo 26:14; Atti 15:40; 16:1-3; 2 Timoteo 4:11|Gli altri furono compagni di viaggio di Paolo.`,
// Esperto
`1 Pietro|Galati|Filippesi|Colossesi|1 Pietro 1:1|Le altre lettere sono di Paolo.
Sapienza|Gioia|Pace|Mansuetudine|Galati 5:22|Gli altri sono aspetti del frutto dello Spirito in Galati 5.
Barabba|Barnaba|Sila|Timoteo|Matteo 27:16; Atti 13:2; 15:40; 16:3|Gli altri viaggiarono con Paolo; Barabba fu liberato al posto di Gesù.
Filippi|Cipro|Malta|Patmos|Atti 13:4; 16:12; 28:1; Apocalisse 1:9|Le altre sono isole; Filippi era una città della Macedonia.
Marco|Romani|Efesini|Colossesi|Marco 1:1; Romani 1:1; Efesini 1:1; Colossesi 1:1|Gli altri sono lettere di Paolo; Marco è un Vangelo.
Erode|Pietro|Giovanni|Paolo|Atti 4:3; 12:4; 16:23|Gli altri furono messi in prigione per il vangelo; Erode vi fece rinchiudere Pietro.`
],
// I testimoni
[
// Semplice
`Erode|Saul|Davide|Salomone|Matteo 2:1; 1 Samuele 10:24; 2 Samuele 5:3; 1 Re 1:39|Erode fu re quando nacque Gesù; gli altri molto prima, uno dopo l'altro.
Sansone|Eva|Sara|Rut|Giudici 13:24; Genesi 3:20; 17:15; Rut 1:4|Sansone è un uomo; gli altri nomi sono di donne.
Una barca|Una fionda|Cinque pietre|Un gigante|Matteo 4:21; 1 Samuele 17:4, 40|Gli altri fanno parte della storia di Davide e Golia.
Giona|Giuseppe|Beniamino|Ruben|Giona 1:1; Genesi 35:23-24|Gli altri erano fratelli, figli di Giacobbe.
Paolo|Adamo|Noè|Abramo|Atti 13:9; Genesi 2:20; 6:9; 12:1|Paolo è nel Nuovo Testamento; le storie degli altri sono nella Genesi.
Il faraone|Pietro|Andrea|Giovanni|Esodo 5:1; Matteo 4:18-21|Gli altri erano pescatori e seguirono Gesù.`,
// Intermedio
`Izebel|Ester|Rut|Debora|1 Re 18:4; Ester 4:16; Rut 1:16; Giudici 4:4|Izebel fece uccidere i profeti di Dio; le altre sono esempi di coraggio e di fede.
Davide e Golia|Pietro e Andrea|Mosè e Aaronne|Caino e Abele|1 Samuele 17:4; Matteo 4:18; Esodo 4:14; Genesi 4:2|Gli altri erano fratelli.
Lot|Elia|Eliseo|Natan|Genesi 11:27; 1 Re 18:22; 19:16; 2 Samuele 12:1|Gli altri furono profeti; Lot era il nipote di Abramo.
Abramo|Mardocheo|Aman|Ester|Genesi 12:1; Ester 2:7; 3:1|Gli altri fanno parte della storia della regina Ester.
Gionatan|Boaz|Naomi|Rut|1 Samuele 18:1; Rut 1–2|Gli altri fanno parte della storia di Rut.
Saul|Isacco|Esaù|Giacobbe|1 Samuele 9:2; Genesi 25:21-26|Gli altri sono un padre e i suoi due figli gemelli.`,
// Esperto
`Agar|Lea|Rachele|Bila|Genesi 16; 29–30|Le altre diedero figli a Giacobbe; Agar fu la madre di Ismaele.
Gionatan|Eliab|Abinadab|Samma|1 Samuele 14:1; 16:6-9|Gli altri sono fratelli di Davide; Gionatan era il suo amico, figlio di Saul.
Beniamino|Caino|Abele|Set|Genesi 4:1-2, 25; 35:18|Gli altri erano figli di Adamo; Beniamino era figlio di Giacobbe.
Marta|Anna|Sara|Elisabetta|Luca 1:57; 10:38; 1 Samuele 1:20; Genesi 21:2|Le altre ebbero un figlio dopo una lunga attesa.
Lot|Sem|Cam|Iafet|Genesi 6:10; 11:27|Gli altri erano figli di Noè; Lot era nipote di Abramo.
Erodiade|Maria|Elisabetta|Anna|Luca 1:41-46; 2:36-38; Marco 6:17|Le altre lodarono Dio per la venuta di Gesù; Erodiade odiava Giovanni il battista.`
],
// Luoghi e oggetti
[
// Semplice
`Il pesce|L'olivo|Il fico|La palma|Giona 2; Genesi 8:11; 3:7; Giovanni 12:13|Gli altri sono alberi.
La torre di Babele|Il Sinai|Il Carmelo|Il Nebo|Genesi 11:9; Esodo 19:20; 1 Re 18:20; Deuteronomio 34:1|Gli altri sono monti.
La pietra|Il pane|Il pesce|La manna|1 Samuele 17:49; Giovanni 6:9; Esodo 16:15|Gli altri si mangiano.
L'Egitto|Betlemme|Gerico|Gerusalemme|Esodo 1:8; Matteo 2:1; 21:10; Giosuè 6:1|L'Egitto è un paese; gli altri nomi sono di città.
La sabbia|L'oro|L'incenso|La mirra|Matteo 2:11; 7:26|Gli altri sono i doni dei magi.
Il treno|La barca|Il carro|Il cammello|Genesi 24:10; Marco 4:36; Atti 8:28|Al tempo della Bibbia i treni non esistevano!`,
// Intermedio
`Il Giordano|Betlemme|Cana|Nazaret|Matteo 2:1, 23; 3:13; Giovanni 2:1|Il Giordano è un fiume; gli altri sono luoghi abitati.
La rete|La fionda|La spada|La lancia|Matteo 4:20; 1 Samuele 17:40, 45|Le altre sono armi.
Il pane|Il vino|L'acqua|Il latte|Giovanni 2:9; 4:7; 6:35; Esodo 3:8|Gli altri si bevono.
La lampada|La cetra|La tromba|Il tamburello|Matteo 5:15; 1 Samuele 16:23; Giosuè 6:4; Esodo 15:20|Gli altri sono strumenti musicali.
Il palazzo del faraone|Il tabernacolo|Il tempio|La sinagoga|Esodo 7:23; 40:34; 1 Re 8:29; Luca 4:16|Gli altri sono luoghi dove si pregava Dio.
Il leone|La pecora|Il cammello|La capra|Daniele 6:16; Luca 15:4; Genesi 24:10; 30:32|Il leone è un animale selvatico; gli altri si allevavano.`,
// Esperto
`Chidron|Carmelo|Nebo|Tabor|Giovanni 18:1|Gli altri sono monti; il Chidron è un torrente.
Il trono d'avorio|Il candelabro|La mensa dei pani|L'altare dei profumi|Esodo 25; 30; 1 Re 10:18|Gli altri erano nel tabernacolo; il trono fu costruito da Salomone.
Il Sinai|Il Nilo|Il Giordano|L'Eufrate|Esodo 19:20|Gli altri sono fiumi; il Sinai è un monte.
La fionda|La cetra|La tromba|I cembali|1 Samuele 17:50; Salmo 150:3-5|Gli altri sono strumenti musicali; con la fionda Davide colpì Golia.
Roma|Betlemme|Nazaret|Capernaum|Matteo 2:1, 23; 4:13; Atti 28:16|Nelle altre visse Gesù; a Roma fu portato Paolo.
Il vitello d'oro|L'arca|Il candelabro|La tavola dei pani|Esodo 25:10, 23, 31; 32:4|Gli altri furono fatti per ordine di Dio; il vitello fu un idolo.`
]
];

// INDOVINA IL VERSO. Una per riga: racconto|riferimento giusto|sbagliato|sbagliato|sbagliato|dove cercare. I riferimenti sbagliati devono stare ad almeno due versetti di distanza da quello giusto
const VERSO = [
// Le origini
[
// Semplice
`Dio parla e compare la luce|Genesi 1:3|Genesi 1:9|Genesi 1:20|Genesi 1:26|Genesi, capitolo 1
Dio crea l'uomo e la donna a sua immagine|Genesi 1:27|Genesi 1:6|Genesi 1:11|Genesi 1:20|Genesi, capitolo 1
Il settimo giorno Dio si riposa|Genesi 2:2|Genesi 2:7|Genesi 2:10|Genesi 2:19|Genesi, capitolo 2
La pioggia cade per quaranta giorni e quaranta notti|Genesi 7:12|Genesi 7:2|Genesi 7:9|Genesi 7:24|Genesi, capitolo 7
Gli uomini vogliono costruire una torre alta fino al cielo|Genesi 11:4|Genesi 11:1|Genesi 11:9|Genesi 11:27|Genesi, capitolo 11
Dio chiede di non rubare|Esodo 20:15|Esodo 20:3|Esodo 20:8|Esodo 20:12|Esodo, capitolo 20`,
// Intermedio
`Dio fa guardare il cielo ad Abramo e gli dice di contare le stelle|Genesi 15:5|Genesi 15:1|Genesi 15:9|Genesi 15:17|Genesi, capitolo 15
Giacobbe sogna una scala con gli angeli che salgono e scendono|Genesi 28:12|Genesi 28:5|Genesi 28:16|Genesi 28:20|Genesi, capitolo 28
L'uomo dà un nome a tutti gli animali|Genesi 2:20|Genesi 2:4|Genesi 2:9|Genesi 2:16|Genesi, capitolo 2
Dio chiede di ricordarsi del giorno del riposo|Esodo 20:8|Esodo 20:3|Esodo 20:13|Esodo 20:16|Esodo, capitolo 20
Mosè stende la mano e il mare si divide|Esodo 14:21|Esodo 14:5|Esodo 14:13|Esodo 14:31|Esodo, capitolo 14
Dio dice a Giosuè di essere coraggioso, perché sarà con lui ovunque vada|Giosuè 1:9|Giosuè 1:2|Giosuè 1:4|Giosuè 1:12|Giosuè, capitolo 1`,
// Esperto
`Dio dice che per l'uomo non va bene restare senza compagnia e promette un aiuto adatto a lui|Genesi 2:18|Genesi 2:7|Genesi 2:15|Genesi 2:24|Il libro della Genesi
L'animale più astuto apre bocca e mette in dubbio ciò che Dio ha detto|Genesi 3:1|Genesi 3:6|Genesi 3:13|Genesi 3:19|Il libro della Genesi
Dio promette a un uomo che, grazie a lui, la benedizione arriverà a tutte le famiglie del mondo|Genesi 12:3|Genesi 12:1|Genesi 12:7|Genesi 12:10|Il libro della Genesi
Mosè assicura al popolo spaventato che a combattere sarà il Signore|Esodo 14:14|Esodo 14:10|Esodo 14:21|Esodo 14:27|Il libro dell'Esodo
Il comandamento legato alla promessa di una vita lunga|Esodo 20:12|Esodo 20:3|Esodo 20:8|Esodo 20:15|Il libro dell'Esodo
Un capo d'Israele dichiara che lui e la sua famiglia hanno deciso chi servire|Giosuè 24:15|Giosuè 24:2|Giosuè 24:19|Giosuè 24:27|Il libro di Giosuè`
],
// Sapienza e profeti
[
// Semplice
`Il Signore è come un pastore: con lui non manca nulla|Salmo 23:1|Salmo 23:3|Salmo 23:5|Salmo 23:6|Il Salmo 23
I cieli raccontano quanto è grande Dio|Salmo 19:1|Salmo 19:4|Salmo 19:7|Salmo 19:12|Il Salmo 19
Tutto ciò che respira è invitato a lodare il Signore|Salmo 150:6|Salmo 150:1|Salmo 150:3|Salmo 150:4|Il Salmo 150
L'aiuto viene dal Signore, che ha fatto il cielo e la terra|Salmo 121:2|Salmo 121:4|Salmo 121:6|Salmo 121:8|Il Salmo 121
Un profeta scappa e trova una nave che va lontano|Giona 1:3|Giona 1:1|Giona 1:7|Giona 1:12|Giona, capitolo 1
Daniele viene gettato nella fossa dei leoni|Daniele 6:16|Daniele 6:1|Daniele 6:10|Daniele 6:26|Daniele, capitolo 6`,
// Intermedio
`Una risposta gentile fa passare la rabbia|Proverbi 15:1|Proverbi 15:8|Proverbi 15:16|Proverbi 15:22|Proverbi, capitolo 15
Chi spera nel Signore vola come le aquile e corre senza stancarsi|Isaia 40:31|Isaia 40:3|Isaia 40:11|Isaia 40:26|Isaia, capitolo 40
Dio chiede chi mandare e il profeta si offre|Isaia 6:8|Isaia 6:1|Isaia 6:4|Isaia 6:11|Isaia, capitolo 6
Una mano misteriosa scrive sulla parete del palazzo|Daniele 5:5|Daniele 5:1|Daniele 5:17|Daniele 5:30|Daniele, capitolo 5
Dio ci ha formati quando eravamo ancora nel grembo della mamma|Salmo 139:13|Salmo 139:1|Salmo 139:7|Salmo 139:23|Il Salmo 139
I marinai gettano il profeta in mare e la tempesta si calma|Giona 1:15|Giona 1:2|Giona 1:5|Giona 1:9|Giona, capitolo 1`,
// Esperto
`Anche attraversando una valle buia, il poeta non ha paura|Salmo 23:4|Salmo 23:1|Salmo 23:2|Salmo 23:6|Il libro dei Salmi
Fidarsi del Signore con tutto il cuore, invece di contare sulla propria intelligenza|Proverbi 3:5|Proverbi 3:1|Proverbi 3:9|Proverbi 3:27|Il libro dei Proverbi
Ogni cosa sotto il cielo ha il suo momento|Ecclesiaste 3:1|Ecclesiaste 3:12|Ecclesiaste 3:14|Ecclesiaste 3:20|Il libro dell'Ecclesiaste
Ci siamo persi tutti come un gregge, e la colpa di tutti è ricaduta su uno solo|Isaia 53:6|Isaia 53:3|Isaia 53:9|Isaia 53:12|Il libro di Isaia
Anche se Dio non li salvasse, tre uomini non si inchineranno alla statua|Daniele 3:18|Daniele 3:6|Daniele 3:14|Daniele 3:25|Il libro di Daniele
Dio chiede se non sia giusto avere pietà di una città piena di gente e di animali|Giona 4:11|Giona 4:2|Giona 4:5|Giona 4:8|Il libro di Giona`
],
// Gesù
[
// Semplice
`Una stella si ferma sopra il luogo dove si trova il bambino|Matteo 2:9|Matteo 2:1|Matteo 2:4|Matteo 2:16|Matteo, capitolo 2
Un angelo dice ai pastori di non avere paura|Luca 2:10|Luca 2:1|Luca 2:7|Luca 2:21|Luca, capitolo 2
Comincia la preghiera che Gesù insegna ai discepoli|Matteo 6:9|Matteo 6:1|Matteo 6:19|Matteo 6:25|Matteo, capitolo 6
Gesù vuole che i bambini vadano da lui|Marco 10:14|Marco 10:2|Marco 10:21|Marco 10:46|Marco, capitolo 10
Gesù ordina al vento e al mare di calmarsi|Marco 4:39|Marco 4:3|Marco 4:21|Marco 4:35|Marco, capitolo 4
Un angelo dice alle donne che Gesù non è più lì, perché è risorto|Matteo 28:6|Matteo 28:1|Matteo 28:11|Matteo 28:19|Matteo, capitolo 28`,
// Intermedio
`Gesù dice ai discepoli che sono la luce del mondo|Matteo 5:14|Matteo 5:3|Matteo 5:9|Matteo 5:44|Matteo, capitolo 5
Dio ama così tanto il mondo da donare il suo unico Figlio|Giovanni 3:16|Giovanni 3:3|Giovanni 3:8|Giovanni 3:30|Giovanni, capitolo 3
Bisogna trattare gli altri come vorremmo essere trattati noi|Matteo 7:12|Matteo 7:1|Matteo 7:7|Matteo 7:24|Matteo, capitolo 7
Un uomo piccolo di statura corre avanti e sale su un albero|Luca 19:4|Luca 19:8|Luca 19:10|Luca 19:41|Luca, capitolo 19
Gesù dice di essere il buon pastore che dà la vita per le pecore|Giovanni 10:11|Giovanni 10:1|Giovanni 10:7|Giovanni 10:27|Giovanni, capitolo 10
Una vedova povera offre due monetine|Marco 12:42|Marco 12:17|Marco 12:30|Marco 12:38|Marco, capitolo 12`,
// Esperto
`Chi si impegna per la pace sarà chiamato figlio di Dio|Matteo 5:9|Matteo 5:5|Matteo 5:13|Matteo 5:37|Il Vangelo di Matteo
Un neonato viene fasciato e messo dove mangiano gli animali, perché altrove non c'è posto|Luca 2:7|Luca 2:4|Luca 2:14|Luca 2:19|Il Vangelo di Luca
Gesù piange|Giovanni 11:35|Giovanni 11:5|Giovanni 11:25|Giovanni 11:43|Il Vangelo di Giovanni
Gesù spiega a Tommaso qual è l'unica via per arrivare al Padre|Giovanni 14:6|Giovanni 14:2|Giovanni 14:15|Giovanni 14:27|Il Vangelo di Giovanni
Il cuore di una persona sta dove si trova il suo tesoro|Matteo 6:21|Matteo 6:9|Matteo 6:24|Matteo 6:33|Il Vangelo di Matteo
Un pastore lascia novantanove pecore per cercare quella perduta|Luca 15:4|Luca 15:1|Luca 15:20|Luca 15:31|Il Vangelo di Luca`
],
// La chiesa
[
// Semplice
`Gesù sale verso il cielo e una nuvola lo nasconde|Atti 1:9|Atti 1:4|Atti 1:14|Atti 1:26|Atti, capitolo 1
Una luce dal cielo brilla intorno a Saulo lungo la strada|Atti 9:3|Atti 9:10|Atti 9:18|Atti 9:25|Atti, capitolo 9
Di notte, in prigione, due uomini pregano e cantano|Atti 16:25|Atti 16:1|Atti 16:14|Atti 16:33|Atti, capitolo 16
Lo zoppo guarito cammina, salta e loda Dio|Atti 3:8|Atti 3:1|Atti 3:12|Atti 3:19|Atti, capitolo 3
I figli devono ubbidire ai genitori|Efesini 6:1|Efesini 6:4|Efesini 6:10|Efesini 6:17|Efesini, capitolo 6
Chi non ama non conosce Dio, perché Dio è amore|1 Giovanni 4:8|1 Giovanni 4:1|1 Giovanni 4:12|1 Giovanni 4:19|1 Giovanni, capitolo 4`,
// Intermedio
`Gesù sta alla porta e bussa|Apocalisse 3:20|Apocalisse 3:1|Apocalisse 3:8|Apocalisse 3:14|Apocalisse, capitolo 3
Dio asciugherà ogni lacrima e non ci sarà più la morte|Apocalisse 21:4|Apocalisse 21:1|Apocalisse 21:9|Apocalisse 21:22|Apocalisse, capitolo 21
Si può affrontare ogni cosa grazie a colui che ci dà forza|Filippesi 4:13|Filippesi 4:4|Filippesi 4:8|Filippesi 4:19|Filippesi, capitolo 4
Dio ama chi dona con gioia|2 Corinzi 9:7|2 Corinzi 9:1|2 Corinzi 9:10|2 Corinzi 9:15|2 Corinzi, capitolo 9
Bisogna essere gentili e perdonarsi, come Dio ha perdonato noi|Efesini 4:32|Efesini 4:3|Efesini 4:15|Efesini 4:26|Efesini, capitolo 4
Chi non ha saggezza può chiederla a Dio, che dona con generosità|Giacomo 1:5|Giacomo 1:2|Giacomo 1:12|Giacomo 1:19|Giacomo, capitolo 1`,
// Esperto
`L'amore sa aspettare, fa del bene, non è invidioso e non si vanta|1 Corinzi 13:4|1 Corinzi 13:1|1 Corinzi 13:8|1 Corinzi 13:12|La prima lettera ai Corinzi
Per chi ama Dio, ogni cosa contribuisce al bene|Romani 8:28|Romani 8:1|Romani 8:18|Romani 8:38|La lettera ai Romani
La salvezza arriva per grazia, mediante la fede: è un dono di Dio|Efesini 2:8|Efesini 2:1|Efesini 2:14|Efesini 2:19|La lettera agli Efesini
Le quattro abitudini dei primi credenti: insegnamento, comunione, pane spezzato e preghiere|Atti 2:42|Atti 2:4|Atti 2:17|Atti 2:38|Il libro degli Atti
Invece di angosciarsi, portare a Dio ogni richiesta, ringraziando|Filippesi 4:6|Filippesi 4:3|Filippesi 4:13|Filippesi 4:19|La lettera ai Filippesi
La definizione della fede: certezza di ciò che si spera e non si vede ancora|Ebrei 11:1|Ebrei 11:6|Ebrei 11:8|Ebrei 11:31|La lettera agli Ebrei`
],
// I testimoni
[
// Semplice
`Un padre ama un figlio più degli altri e gli fa una veste speciale|Genesi 37:3|Genesi 37:7|Genesi 37:18|Genesi 37:28|Genesi, capitolo 37
Una pietra colpisce il gigante in fronte|1 Samuele 17:49|1 Samuele 17:4|1 Samuele 17:17|1 Samuele 17:32|1 Samuele, capitolo 17
Un uomo di settantacinque anni parte come Dio gli ha detto|Genesi 12:4|Genesi 12:8|Genesi 12:10|Genesi 12:16|Genesi, capitolo 12
Pietro e Andrea lasciano subito le reti e seguono Gesù|Matteo 4:20|Matteo 4:1|Matteo 4:11|Matteo 4:24|Matteo, capitolo 4
Un fratello geloso uccide suo fratello nei campi|Genesi 4:8|Genesi 4:1|Genesi 4:15|Genesi 4:20|Genesi, capitolo 4
Il piccolo Samuele corre dal sacerdote Eli credendo di essere stato chiamato|1 Samuele 3:5|1 Samuele 3:1|1 Samuele 3:11|1 Samuele 3:20|1 Samuele, capitolo 3`,
// Intermedio
`Pietro si ricorda delle parole di Gesù sul gallo e piange|Matteo 26:75|Matteo 26:26|Matteo 26:36|Matteo 26:49|Matteo, capitolo 26
Un uomo potente dice ai fratelli chi è davvero: è Giuseppe!|Genesi 45:3|Genesi 45:9|Genesi 45:16|Genesi 45:24|Genesi, capitolo 45
Una regina chiede al re di salvare lei e il suo popolo|Ester 7:3|Ester 7:1|Ester 7:7|Ester 7:10|Ester, capitolo 7
Salomone chiede a Dio un cuore capace di giudicare bene|1 Re 3:9|1 Re 3:3|1 Re 3:16|1 Re 3:25|1 Re, capitolo 3
Un principe regala a Davide il suo mantello e le sue armi|1 Samuele 18:4|1 Samuele 18:7|1 Samuele 18:11|1 Samuele 18:20|1 Samuele, capitolo 18
Una sorella si siede ai piedi di Gesù per ascoltarlo|Luca 10:39|Luca 10:2|Luca 10:25|Luca 10:33|Luca, capitolo 10`,
// Esperto
`Una nuora promette alla suocera di seguirla ovunque e di avere il suo stesso Dio|Rut 1:16|Rut 1:4|Rut 1:12|Rut 1:20|Il libro di Rut
Di notte un ragazzo si sente chiamare e risponde che è pronto ad ascoltare|1 Samuele 3:10|1 Samuele 3:1|1 Samuele 3:13|1 Samuele 3:18|Il primo libro di Samuele
Un giovane dice al gigante che non viene con spada e lancia, ma nel nome del Signore|1 Samuele 17:45|1 Samuele 17:4|1 Samuele 17:28|1 Samuele 17:50|Il primo libro di Samuele
Un parente fa notare alla regina che forse è salita al trono proprio per quel momento|Ester 4:14|Ester 4:1|Ester 4:8|Ester 4:16|Il libro di Ester
Una giovane accetta ciò che l'angelo le ha annunciato e si dichiara serva del Signore|Luca 1:38|Luca 1:13|Luca 1:28|Luca 1:63|Il Vangelo di Luca
Nonostante il divieto, un uomo continua a pregare tre volte al giorno|Daniele 6:10|Daniele 6:3|Daniele 6:16|Daniele 6:22|Il libro di Daniele`
],
// Luoghi e oggetti
[
// Semplice
`Dio mette un arco nelle nuvole come segno della sua promessa|Genesi 9:13|Genesi 9:1|Genesi 9:7|Genesi 9:20|Genesi, capitolo 9
La colomba torna con una foglia d'olivo nel becco|Genesi 8:11|Genesi 8:1|Genesi 8:4|Genesi 8:20|Genesi, capitolo 8
Un cespuglio brucia ma non si consuma|Esodo 3:2|Esodo 3:5|Esodo 3:11|Esodo 3:14|Esodo, capitolo 3
Una mamma mette il suo bambino in un canestro vicino al fiume|Esodo 2:3|Esodo 2:10|Esodo 2:15|Esodo 2:21|Esodo, capitolo 2
Una casa resiste alla tempesta perché è costruita sulla roccia|Matteo 7:25|Matteo 7:1|Matteo 7:7|Matteo 7:13|Matteo, capitolo 7
La folla stende mantelli e rami sulla strada davanti a Gesù|Matteo 21:8|Matteo 21:1|Matteo 21:12|Matteo 21:19|Matteo, capitolo 21`,
// Intermedio
`Il maestro di tavola assaggia l'acqua diventata vino|Giovanni 2:9|Giovanni 2:1|Giovanni 2:13|Giovanni 2:19|Giovanni, capitolo 2
Un carro di fuoco appare ed Elia sale al cielo|2 Re 2:11|2 Re 2:6|2 Re 2:14|2 Re 2:20|2 Re, capitolo 2
Un uomo trova un tesoro in un campo e vende tutto per comprarlo|Matteo 13:44|Matteo 13:3|Matteo 13:31|Matteo 13:55|Matteo, capitolo 13
Le acque del Giordano si fermano e il popolo passa|Giosuè 3:16|Giosuè 3:1|Giosuè 3:5|Giosuè 3:9|Giosuè, capitolo 3
Un grappolo d'uva così grande che lo portano in due|Numeri 13:23|Numeri 13:2|Numeri 13:17|Numeri 13:30|Numeri, capitolo 13
La cortina del tempio si strappa in due|Matteo 27:51|Matteo 27:5|Matteo 27:24|Matteo 27:37|Matteo, capitolo 27`,
// Esperto
`Dio chiede di togliersi i sandali, perché quel luogo è santo|Esodo 3:5|Esodo 3:2|Esodo 3:8|Esodo 3:12|Il libro dell'Esodo
Le trombe suonano, il popolo grida e le mura crollano|Giosuè 6:20|Giosuè 6:4|Giosuè 6:10|Giosuè 6:26|Il libro di Giosuè
Camminando per la città, un apostolo ha visto un altare dedicato a un dio che nessuno conosce|Atti 17:23|Atti 17:11|Atti 17:18|Atti 17:34|Il libro degli Atti
Il popolo dà un nome al cibo bianco del deserto, che sa di focaccia al miele|Esodo 16:31|Esodo 16:3|Esodo 16:18|Esodo 16:33|Il libro dell'Esodo
Gesù promette un'acqua che toglie la sete per sempre e diventa una sorgente|Giovanni 4:14|Giovanni 4:6|Giovanni 4:9|Giovanni 4:24|Il Vangelo di Giovanni
Le porte della città sono perle, una per ciascuna, e la piazza è d'oro|Apocalisse 21:21|Apocalisse 21:2|Apocalisse 21:12|Apocalisse 21:16|Il libro dell'Apocalisse`
]
];

const LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
const TYPES = {
  diretta: ([question, right, w1, w2, w3, ref, note]) => ({ question, options: [right, w1, w2, w3], ref, note }),
  chi: ([right, w1, w2, w3, ref, ...clues]) => ({ options: [right, w1, w2, w3], ref, clues }),
  ordine: ([question, ref, ...options]) => ({ question, ref, options }),
  verso: ([question, right, w1, w2, w3, where]) => ({ question, options: [right, w1, w2, w3], ref: right, where }),
  intruso: ([odd, a, b, c, ref, note]) => ({ options: [odd, a, b, c], ref, note })
};
// Dai testi alle prove, items[tipo][area][livello]: serve anche a questions.en.js, così le due lingue hanno le stesse prove con gli stessi id
function build(areas, sources, events) {
  const items = {};
  Object.entries(sources).forEach(([type, byArea]) => {
    items[type] = byArea.map((texts, area) => Object.fromEntries(LEVEL_IDS.map((level, i) =>
      [level, texts[i].split('\n').map((l, n) => ({ id: `${type}-${area}-${level}-${n}`, type, area, level, ...TYPES[type](l.split('|')) }))])));
  });
  return { events, areas, items };
}

// SORPRESE LUNGO LA STRADA. Una voce per riga, si possono aggiungere o togliere liberamente.
const lines = t => t.split('\n');
const events = {
  // Passi da trovare e leggere ad alta voce
  corsa: lines(`Genesi 1:1
Salmo 23:1
Giovanni 3:16
Matteo 5:14
Filippesi 4:13
Esodo 20:12
Giosuè 1:9
Isaia 40:31
Salmo 46:1
Romani 8:28
1 Pietro 5:7
Giacomo 1:5
Ebrei 11:1
Rut 1:16
Proverbi 3:5
Matteo 6:33
Luca 2:11
Salmo 119:105
Marco 10:14
1 Giovanni 4:8
Atti 1:8
Efesini 6:1
2 Timoteo 1:7
Geremia 29:11
Salmo 150:6
Apocalisse 3:20
Matteo 28:20
Proverbi 17:17`),
  // Scene da mimare senza parlare
  mimo: lines(`Davide affronta Golia
Noè fa entrare gli animali nell'arca
Giona e il grande pesce
Zaccheo sale sull'albero
Sansone abbatte le colonne
Mosè davanti al pruno ardente
Daniele nella fossa dei leoni
Elia nutrito dai corvi
Balaam e l'asina che parla
Pietro cammina sull'acqua
Il figlio perduto tra i maiali
Eutico si addormenta alla finestra
Il buon Samaritano aiuta il ferito
Il giro attorno alle mura di Gerico
Adamo dà un nome agli animali
Eva ascolta il serpente
Giacobbe sogna la scala fino al cielo
Mosè apre il mare con il bastone
I magi seguono la stella
Naaman si immerge sette volte nel Giordano
Gesù calma la tempesta
La donna cerca la moneta perduta
Quattro amici calano un malato dal tetto
I pescatori tirano su le reti piene
Il pastore ritrova la pecora perduta
Samuele si sveglia di notte e corre da Eli
Gesù lava i piedi ai discepoli
Gesù entra a Gerusalemme su un asino`),
  // Categorie per la catena: decide l'animatore se la parola vale
  catena: lines(`Libri della Bibbia
Donne della Bibbia
Animali nominati nella Bibbia
Miracoli di Gesù
Parabole di Gesù
Città e paesi della Bibbia
Re nominati nella Bibbia
Persone coraggiose della Bibbia
Cibi e bevande nominati nella Bibbia
Mestieri nominati nella Bibbia
Monti, fiumi e laghi della Bibbia
Cose create da Dio
Oggetti nominati nella Bibbia
Persone che hanno incontrato Gesù
Persone nominate nella Genesi
Cose per cui ringraziare Dio`),
  // Elenchi da completare tutti insieme: titolo|riferimento|voci
  coro: lines(`I dodici apostoli|Matteo 10:2-4|Pietro|Andrea|Giacomo di Zebedeo|Giovanni|Filippo|Bartolomeo|Tommaso|Matteo|Giacomo d'Alfeo|Taddeo|Simone|Giuda Iscariota
Le dieci piaghe d'Egitto|Esodo 7–12|Sangue|Rane|Zanzare|Mosche|Morte del bestiame|Ulceri|Grandine|Locuste|Tenebre|Morte dei primogeniti
Il frutto dello Spirito|Galati 5:22-23|Amore|Gioia|Pace|Pazienza|Benevolenza|Bontà|Fedeltà|Mansuetudine|Autocontrollo
Che cosa creò Dio?|Genesi 1|Luce|Cielo|Mare|Terra|Piante|Sole|Luna|Stelle|Pesci|Uccelli|Animali della terra|Uomo e donna
I dieci comandamenti: di che cosa parlano?|Esodo 20:3-17|Un solo Dio|Idoli|Nome di Dio|Giorno del riposo|Onorare i genitori|Uccidere|Tradire|Rubare|Mentire|Desiderare le cose altrui
L'armatura di Dio|Efesini 6:14-17|Cintura della verità|Corazza della giustizia|Scarpe della pace|Scudo della fede|Elmo della salvezza|Spada dello Spirito
I personaggi del Natale|Matteo 1–2; Luca 1–2|Gesù|Maria|Giuseppe|Gabriele|Pastori|Magi|Erode|Simeone
I luoghi della vita di Gesù|Dai quattro Vangeli|Betlemme|Nazaret|Gerusalemme|Gerico|Cana|Betania|Capernaum|Fiume Giordano|Mare di Galilea
I primi libri della Bibbia|Da Genesi a Rut|Genesi|Esodo|Levitico|Numeri|Deuteronomio|Giosuè|Giudici|Rut
I primi libri del Nuovo Testamento|Da Matteo a Galati|Matteo|Marco|Luca|Giovanni|Atti|Romani|1 Corinzi|2 Corinzi|Galati
La famiglia di Giacobbe|Genesi 29–35|Giacobbe|Rachele|Lea|Isacco|Rebecca|Esaù|Giuseppe|Beniamino|Giuda`).map(l => { const [title, ref, ...items] = l.split('|'); return { title, ref, items }; })
};
const bank = build(AREAS, { diretta: DIRETTE, chi: CHI, ordine: ORDINE, intruso: INTRUSO, verso: VERSO }, events);
bank.build = build;
if (typeof module !== 'undefined') module.exports = bank; else root.BANK = bank;
})(typeof window !== 'undefined' ? window : globalThis);
