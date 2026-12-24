(function (RS) {
'use strict';
RS.VERSION = '2.0';
RS.BUILD = 303;
RS.DATA_BUILD = '2026-12-24';
RS.versioneEstesa = () => RS.VERSION + ' · build ' + RS.BUILD + ' del ' + RS.DATA_BUILD.split('-').reverse().join('/');
RS.NOVITA = [
{ build: 303, data: '2026-12-24', voci: [
'Schizzo: anche le frenate curve e i tratti liberi si modificano con poche maniglie, come le strade. Le tracce tracciate un punto alla volta con più di dieci punti, da questa versione, tengono una maniglia su ognuno.',
'Schizzo: toccando una strada compaiono subito le sue maniglie, senza passare dalla penna «Modifica». Dopo la modifica, «Annulla» in basso annulla proprio quella.',
'Schizzo: le curve a S e le strade dritte che diventano curve seguono il tratto disegnato; prima la curva veniva tagliata.',
'Schizzo: la frenata curva arriva al veicolo piegando dolcemente, senza spigolo. Un tocco su una maniglia non sposta più il punto.',
'Schizzo: una via laterale che parte da una strada corta diventa un incrocio a T; a volte veniva presa per la continuazione della strada e unita con una curva.',
'Schizzo: nelle pieghe strette e dove due strade si uniscono in una, l\'asfalto non sporge più oltre la curva.',
'Schizzo: il riquadro con i pulsanti si sposta in alto quando coprirebbe le maniglie di quello che si sta modificando.',
'Coinvolti: nuovo pulsante «Targa o telaio sul veicolo». Dalla foto della targa (auto, moto, ciclomotore) o della targhetta del telaio l\'app propone il dato e avvisa se è diverso da quello della scheda.',
'Corretto: la targa di una moto sulla carta di circolazione o sull\'assicurazione poteva essere letta come targa da auto (AB12345 diventava AB123AS).',
'Corretto: fotografando un secondo documento mentre l\'app leggeva il primo, i dati potevano finire proposti alla persona sbagliata. Ora le letture vanno una alla volta.',
'Documenti: si leggono anche passaporto e permesso di soggiorno; dalla carta di circolazione anche tipo di veicolo, classe ambientale e CO2, e i campi si riconoscono anche senza parentesi.',
'Assicurazione: la compagnia non si confonde più con parole comuni («condizioni generali», «prima rata», «marca»); si leggono polizze divise da spazi e scadenze con l\'ora o sotto l\'etichetta.',
'Documenti: se il proprietario è il conducente la spunta si mette da sola, in qualunque ordine si fotografino i documenti. Se la foto si legge male l\'app lo dice; se non riconosce dati propone di rifarla.',
'Procedura guidata: ora i passi sono sei, nell\'ordine del lavoro sul posto: Luogo, Dati dei coinvolti, Disegno, Foto, Misure, Controllo e atti. Le foto vengono prima delle misure, come nella sequenza della norma UNI 11472.',
'Procedura guidata: il passo «Luogo» raccoglie posizione, via, data e ora, meteo, luce e soccorsi.',
'Controllo e atti: si vedono tutte le voci che mancano, divise fra quelle da fare sul posto e quelle da completare anche in ufficio; toccandone una si va dove si sistema.',
'Procedura guidata: l\'elenco dei passi dice a che punto è ognuno; chiudendo le misure a metà propone di riprenderle; senza due punti fissi avvisa prima di misurare.',
'Autodiagnosi: 126 prove.'
] },
{ build: 302, data: '2026-12-24', voci: [
'Schizzo: una strada curva si modifica con poche maniglie (i capi, le pieghe e il colmo delle curve) invece di decine di punti. Trascinandone una, il tratto attorno la segue e la curva resta liscia. Vale anche per i disegni già salvati, che non cambiano finché non li si tocca.',
'Corretto: trascinando un punto di una strada curva fatta con lo schizzo, il punto si agganciava a quelli vicini della stessa strada.',
'Autodiagnosi: 118 prove.'
] },
{ build: 301, data: '2026-12-24', voci: [
'Ostacolo urtato: nelle proprietà si sceglie il veicolo che l\'ha colpito (se è uno solo si imposta da sé). Per palo, albero, cartello… le misure guidate chiedono, dopo i capisaldi, anche le distanze fra l\'ostacolo e i due punti più vicini di quel veicolo. Finiscono nel verbale.',
'Misure guidate: la piantina è larga quanto lo schermo e il veicolo si vede molto più grande, senza la lettera sopra. Il punto da misurare ha la targhetta rossa, il caposaldo sta dalla parte giusta, marca e targa si leggono intere. Per base, punti P e ostacoli si vede quello che c\'è intorno.',
'Autodiagnosi: 117 prove.'
] },
{ build: 300, data: '2026-12-24', voci: [
'Ostacolo urtato: palo, albero, paracarro, cartello, guard-rail, muro, edificio… hanno nelle proprietà la spunta «Urtato nel sinistro». Sul disegno compare il contorno rosso tratteggiato, in legenda e nel verbale «ostacolo urtato». I simboli prendono anche il loro punto P, da misurare come gli altri.',
'Monopattino: nella scheda dei coinvolti c\'è l\'assicurazione. Compagnia e polizza risultano mancanti solo per i sinistri dal 16 luglio 2026, il contrassegno dal 17 maggio 2026, da quando sono obbligatori.',
'Autodiagnosi: 116 prove.'
] },
{ build: 299, data: '2026-12-24', voci: [
'Cono, paracarro, dissuasore, cestino e idrante restano sempre dritti, anche se si ruotano.'
] },
{ build: 298, data: '2026-12-24', voci: [
'Animale: nelle proprietà si sceglie la specie (cane, gatto, cinghiale, capriolo o cervo, cavallo, bovino) e da che parte è rivolto. La grandezza è quella tipica e si può cambiare. Senza specie indicata, e nelle tavole già salvate, compare un\'impronta.',
'Corretto: cambiando il tipo di un simbolo già rilevato (per esempio da macchia di sangue a olio), anche il nome del suo punto P si aggiorna.'
] },
{ build: 297, data: '2026-12-24', voci: [
'Punto d\'investimento: una croce, il cui centro è il punto. La stella resta al punto d\'urto.',
'Palo, cono, paracarro, dissuasore, cestino e idrante hanno ognuno la sua sagoma: prima erano quasi tutti cerchi e in bianco e nero non si distinguevano.',
'Bicicletta a terra, animale, monopattino e macchie nel cerchio e nel rettangolo ridisegnati.',
'Margini della strada riconoscibili anche in bianco e nero: fosso con i tratti di scarpata, banchina con la ghiaia, spartitraffico con cordolo ed erba.'
] },
{ build: 296, data: '2026-12-24', voci: [
'Scheda del monopattino coinvolto: tolte la carta di circolazione e la prima immatricolazione, come per il velocipede.'
] },
{ build: 295, data: '2026-12-24', voci: [
'Monopattino: «Contrassegno» al posto di «Targa» nelle proprietà, nella scheda dei coinvolti, nel verbale e nello scambio dati.'
] },
{ build: 294, data: '2026-12-24', voci: [
'Moto, biciclette e monopattini: la lettera sta di fianco al mezzo, legata da un filo, e non copre più il disegno. Si mette dal lato libero dai numeri dei punti.',
'Velocipedi e carrozzine: nelle proprietà non si chiede più la targa. Nella scheda del velocipede coinvolto non ci sono più targa, carta di circolazione e immatricolazione.',
'Autodiagnosi: 114 prove.'
] },
{ build: 293, data: '2026-12-24', voci: [
'Intestazione e Dati del Comando: tolte le spiegazioni sopra i loghi e sotto il campo Comune.'
] },
{ build: 292, data: '2026-12-24', voci: [
'Tracce più riconoscibili, anche piccole e in bianco e nero: frenata con le costolature dello pneumatico, scarrocciamento come fascia larga con le impronte della ruota di traverso, solco con i graffi del metallo.',
'Reperti e ostacoli ridisegnati: macchie di sangue e di olio diverse fra loro, detriti, parte di veicolo, casco, targa, buca, terriccio, tombino, guard-rail, albero con il tronco, marciapiede con il cordolo. Nuovo: chiusino, in Arredo, Servizi.',
'Pedone che cammina: nelle proprietà si sceglie il verso, o «non indicato». I pedoni delle tavole già salvate restano di fronte.',
'Targa: nelle proprietà si scrive il numero, che compare sul disegno. Marciapiede: si sceglie da che lato sta il cordolo.',
'Bicicletta, motocarro e trattore ridisegnati. Misure e mozzi non cambiano.',
'Corretto: la traccia di accelerazione compariva come «scarrocciamento» nelle tabelle e negli atti.',
'Autodiagnosi: 113 prove.'
] },
{ build: 291, data: '2026-12-23', voci: [
'Logo del Comando: loghi già pronti da scegliere con un tocco (Arma dei Carabinieri, Nucleo Radiomobile, Polizia Stradale, Polizia Locale), in Dati e misure, Intestazione, e nella configurazione iniziale. Resta possibile metterne uno dal dispositivo, o nessuno.',
'Veicoli più curati: fari e fanali seguono la curva della carrozzeria e non escono più dal bordo (auto, furgoni, camion, autobus, anche capovolti e su un fianco). Sistemati anche le bande dell\'auto di servizio, il gancio del carro attrezzi, il pannello dell\'autocisterna, il parabrezza della cabriolet e le ruote degli autobus. Misure e punti di rilievo non cambiano.',
'Autodiagnosi: 112 prove.'
] },
{ build: 290, data: '2026-12-23', voci: [
'Telefono, iPhone e browser: tavole salvate, versioni e foto di sfondo stanno nella memoria grande del dispositivo, non più nei 5 MB del browser che si riempivano con poche foto. Le tavole che ci sono già si spostano da sole alla prima apertura; quelle vecchie si tolgono solo dopo aver controllato che la copia sia identica.',
'Salva conferma solo quando la tavola è scritta davvero. Tavola e foto si scrivono insieme: se qualcosa va storto resta com\'era e un avviso lo dice.',
'Informazioni, Memoria: lo spazio ancora disponibile.',
'Autodiagnosi: 110 prove.'
] },
{ build: 289, data: '2026-12-23', voci: [
'Annulla completo: insieme al disegno torna indietro anche ciò che gli sta attorno, cioè registro delle misure, intestazione, guide, area di stampa e scala. Cambiando la lettera di un caposaldo e annullando, tornano giuste anche le misure. I dati dei coinvolti e le foto restano fuori: un Annulla non li cancella.',
'Stampa su più fogli A4: in Stampa, «Su più fogli A4, se il disegno non ci sta». Una scena lunga resta alla scala scelta e si divide su più fogli con una fascia in comune di 12 mm, che dicono a quale foglio si uniscono. Legenda, dati e firme sul primo. Sulla tavola si vedono le cornici numerate.',
'Prima di stampare la planimetria, del verbale e del fascicolo completo un avviso elenca i dati essenziali che mancano (data, luogo, comune, operatore, base misurata): «Compila» porta al campo, oppure si prosegue lo stesso.',
'Veicoli nuovi con colori diversi fra loro; taxi, forze dell\'ordine e mezzi di soccorso tengono il loro.',
'I comandi rapidi sopra l\'oggetto selezionato si mettono dove non coprono altri veicoli, capisaldi e punti.',
'Pagina iniziale: «Procedura guidata» e «Genera disegno» in evidenza, le altre voci più compatte.',
'PC, finestre sotto i 1280 punti: Salva, Misure e Stampa tengono il nome; «Nuova tavola» è nel menu Altro.',
'Autodiagnosi: 110 prove.'
] },
{ build: 288, data: '2026-12-23', voci: [
'Versioni precedenti: riaprendo la versione di un\'altra tavola, Salva chiede il nome e fa una tavola nuova. Prima poteva finire sopra la tavola aperta in quel momento.',
'Memoria del telefono quasi piena: la foto di sfondo non sparisce più dalla copia di sicurezza automatica.',
'Duplica e Incolla: ogni copia ha la sua lettera o il suo numero (prima un caposaldo duplicato restava «A» come l\'originale, e le misure diventavano ambigue; un veicolo restava senza lettera). Gruppi, frenate e quote copiati non restano legati agli originali; targa e conducente non si copiano. Con Taglia e Incolla resta tutto com\'era.',
'Tastiera del PC: con una finestra o il menu iniziale aperti, Canc, frecce, R e incolla non toccano più il disegno che sta sotto; Esc chiude la finestra. Gli oggetti bloccati non si spostano con le frecce e non si eliminano con Canc.',
'Selezionando un oggetto con la mano poco ferma non si sposta più da solo. Lo scorrimento laterale del touchpad non ingrandisce più.',
'Tavola nuova sempre in scala e con tutti i livelli visibili, anche se quella di prima era fuori scala o aveva livelli nascosti. Guide e area di stampa spostate contano come modifiche da salvare.',
'Un file .json che non è una tavola non svuota più il disegno aperto. Misure negative o zero non sono accettate. Un doppio clic nello stesso punto non crea più tracce invisibili.',
'Ricostruzione, pedone: «Dal disegno» riconosce anche le persone a terra (supina, prona, motociclista, ciclista, bambino).',
'Aspetto chiaro: avvisi, esiti e scritte secondarie più leggibili (il giallo sul bianco quasi non si vedeva). Telefono: campi e caselle delle proprietà più grandi da toccare. Righelli con i colori dell\'aspetto scelto e al posto giusto dopo aver ridimensionato la finestra.',
'Autodiagnosi: 107 prove.'
] },
{ build: 287, data: '2026-12-19', voci: [
'Stalli di sosta visibili anche fuori dalla strada: prima erano solo righe bianche e sulla tavola bianca (un parcheggio a lato della strada) sparivano, anche in stampa. Ora hanno il fondo d\'asfalto con le righe bianche. Per gli stalli dipinti sulla carreggiata, nelle proprietà, Fondo: «Trasparente». In bianco e nero tecnico diventano come le strade: fondo bianco, bordo e righe neri (anche quelli a spina).',
'Autodiagnosi: 105 prove.'
] },
{ build: 286, data: '2026-12-16', voci: [
'Riquadro di dettaglio sulla planimetria: quando il disegno intero viene piccolo (una strada lunga stampata a 1:500) la zona dell\'urto si stampa ingrandita sullo stesso foglio, con la sua scala. In Stampa, «Aggiungi un dettaglio»: sulla tavola compare un rettangolo rosso già attorno ai veicoli, si sposta dal bordo e si ridimensiona dagli angoli. Il disegno si scosta per fargli posto. A scelta anche, o soltanto, su un secondo foglio; se sul primo non ci sta abbastanza ingrandito va da solo sul secondo. Vale per stampa, PDF, PNG, SVG e fascicolo completo.',
'Scritta BOZZA: in cima alle opzioni di stampa un avviso dice perché esce, con due tasti. «Chiudi il rilievo» la toglie da tutti i documenti; «Stampa senza scritta» solo dalla planimetria, compresa la voce «Stato: BOZZA» fra i dati, che prima restava.',
'Autodiagnosi: 104 prove.'
] },
{ build: 285, data: '2026-12-16', voci: [
'Area di stampa che si sposta: si prende la cornice tratteggiata sulla tavola (sul bordo, col mouse o col dito) e la si porta sulla parte del disegno da stampare. Resta dove la metti anche se il disegno cresce; nelle opzioni di stampa «Area di stampa al centro del disegno» la rimette al centro.',
'Caposaldo aggiunto: piazzandone uno oltre ai due della base (dalla tavolozza, dalla triangolazione, dallo schizzo o col tasto destro) l\'app chiede quali altri punti misuri da lì. I punti più vicini al caposaldo nuovo che alla base sono già spuntati, con le distanze approssimative sul disegno; quelli scelti entrano nelle misure guidate insieme alle distanze dalla base. Si riapre dalle proprietà del caposaldo, «Misure da questo caposaldo…».',
'Autodiagnosi: 103 prove.'
] },
{ build: 284, data: '2026-11-17', voci: [
'Telefono, iPhone, file da campo e Firefox: in Apri c\'è «Elimina una tavola». Si sceglie la tavola (con la ricerca se sono tante), si conferma, e sparisce dal dispositivo con le sue immagini, liberando memoria. È definitivo: la conferma ricorda di fare prima la copia di sicurezza se potrebbe servire ancora.',
'Guida: la tolleranza dei 15 giorni (art. 170-bis del Codice delle assicurazioni private) è scritta solo per l\'assicurazione; per la patente non c\'è.'
] },
{ build: 283, data: '2026-11-17', voci: [
'Punti del veicolo: un pallino piccolo segna il punto esatto e il numero sta fuori dalla sagoma, legato da un filo sottile; i numeri vicini si allargano da soli. Il disegno non resta più coperto dai cerchi. Per spostare un punto si trascina il pallino (si prende anche un po\' di lato, a ogni ingrandimento). Il numero si trascina da solo, dove si vuole, e il filo si allunga fino a lì: resta in quella posizione anche se poi si sposta il punto. «Numeri al loro posto» li rimette in automatico.',
'Spiegazioni nelle proprietà: restano tutte nascoste finché non si chiedono (anche quella della posizione dei veicoli a due ruote, che si vedeva sempre). Oltre al tasto Spiegazioni in cima, ogni sezione che ne ha mostra un piccolo «?» accanto al titolo: tocca quello per vedere solo le spiegazioni di quella sezione, lì dove servono.',
'Il nome di ogni punto (mozzo anteriore sinistro, spigolo posteriore lato tetto...) resta quello stabilito anche se il punto si sposta. In Proprietà, Punti di rilievo, ogni punto ha il suo nome scritto: si può cambiare a mano o scegliere dall\'elenco; vuoto torna automatico.',
'Tabella delle misure sul foglio di stampa: nelle opzioni di stampa, Disposizione del foglio, si sceglie se metterla con la legenda (sotto nella colonna, accanto nella fascia) o nel disegno, in uno dei quattro angoli. Ha le stesse righe dell\'atto: base, punti di ogni veicolo con il nome e le distanze dai due capisaldi, altri punti, tracce e altre misure.',
'Motrice ridisegnata: telaio con le traverse, parafanghi, serbatoio, batterie, passerella con i tubi dell\'aria, ralla; anche su un fianco.',
'Mezzi pesanti su un fianco: autocisterna, motrice e macchina operatrice hanno i punti in fondo al mezzo (testata del serbatoio, telaio, benna) e non più a metà, sulla cabina.',
'Autodiagnosi: 101 prove.'
] },
{ build: 282, data: '2026-11-17', voci: [
'Veicoli ridisegnati, visti dall\'alto come nelle foto aeree. Auto: carrozzeria sagomata con il volume, vetri (parabrezza, finestrini, lunotto) con il tetto sopra, fari a goccia, fanali, specchietti. Furgoni, camper e ambulanza: muso arrotondato, parabrezza, tetto con le nervature. Camion e mezzi articolati: cabina nuova con parabrezza, deflettore e specchi; cassoni con il volume. Autobus: fascia dei finestrini, condizionatore e botole sul tetto, parabrezza grande. Le misure restano quelle vere (la scala non cambia) e i mozzi restano dove erano.',
'Su un fianco: sagoma laterale con gli angoli arrotondati, luce dal lato del tetto, ruote con cerchi e razze. Capovolti: auto e furgoni con la loro sagoma arrotondata e il sottoscocca. In bianco e nero luci e ombre si spengono e la trama segue la sagoma.',
'Due ruote con il proprio disegno: motociclo (serbatoio, cupolino, scarico, pneumatico largo), scooter (scocca larga, pedana, scudo, manubrio carenato), ciclomotore a ruote alte (corpo stretto, portapacchi), anche quando sono adagiati su un fianco. Non c\'è più l\'ovale attorno: si rimette con «Contorno evidenziato» nelle proprietà.',
'Punti di rilievo dei veicoli su un fianco: sugli spigoli veri della sagoma («spigolo anteriore, lato ruote», «spigolo posteriore, lato tetto»…), non più agli angoli del rettangolo, fuori dal disegno. Capovolti: sui mozzi, che da sopra si vedono, con destra e sinistra scambiate. Cambiando la posizione del veicolo i punti si rifanno da soli, se non ci sono ancora misure prese.',
'Autodiagnosi: una prova nuova, 99 in tutto.'
] },
{ build: 281, data: '2026-11-16', voci: [
'Aggancio (menu Vista): spento, gli oggetti non si agganciano più a niente e restano esattamente dove li si porta. Prima spegneva solo la griglia: continuavano ad agganciarsi ai punti degli altri oggetti, alla calamita fra elementi uguali, agli allineamenti e alle guide, e la rotazione scattava su 0, 45 e 90 gradi. La scelta vale per tutte le tavole del dispositivo finché non la si cambia; accendendo o spegnendo, un messaggio dice che cosa fa.',
'Detriti, punto d\'urto, macchie, oggetti a terra e gli altri punti utili: dopo le misure sul disegno non compare più il punto verde accanto al simbolo. Il punto da misurare c\'è ancora (nelle misure guidate, nel Rilievo dei punti, nell\'atto e in legenda) e lo segna il simbolo stesso, che si sposta con lui.',
'Misure guidate: la piantina sta accanto a «A → A2» e alla sua descrizione e si vede sempre intera, senza scorrere col dito, anche quando in alto c\'è un avviso o la domanda sulla terza distanza. Il caposaldo su cui mettere il nastro sta su una riga; sui telefoni piccoli l\'avviso si accorcia a tre righe e un tocco lo apre tutto (la voce lo legge comunque per intero). Il tastierino resta fermo.'
] },
{ build: 280, data: '2026-11-16', voci: [
'Misure guidate: il tastierino non si sposta più su e giù fra una misura e l\'altra. La finestra ha sempre la stessa altezza: in basso, fermi, valore, tastierino, Invio, Salta e Indietro; sopra le indicazioni (esito della misura appena presa, caposaldo su cui mettere il nastro, che cosa misurare, piantina), che si adattano allo spazio e, se non ci stanno, scorrono. Il telemetro laser si collega dalla torcia in alto, accanto all\'altoparlante.',
'Controllo delle misure più affidabile: le tre o più distanze di un punto si confrontano con i capisaldi dove li mettono le misure (base misurata, capisaldi aggiunti dalle loro distanze) e non con il disegno. Prima, con la base o un caposaldo disegnati un po\' fuori posto, misure giuste potevano risultare «sbagliate» (con l\'invito a ripeterle) e un errore vero poteva sfuggire.',
'Con quattro distanze, la misura da ripetere è quella che, tolta, fa tornare meglio le altre: prima in qualche caso veniva indicata una misura giusta.',
'Nuovo avviso: quando le distanze tornano ma una di loro è poco controllata dalle altre (gli altri capisaldi arrivano al punto quasi dalla stessa direzione), il programma lo dice e consiglia una distanza da un caposaldo in un\'altra direzione: un errore in quella misura sposterebbe il punto senza che nulla lo segnali.',
'Allinea il disegno: i veicoli lunghi (autoarticolati, autosnodati, autobus) con i punti da una parte e dall\'altra della base vanno al loro posto. Con due distanze ogni punto ha due posizioni possibili, speculari rispetto alla base: ora si sceglie la combinazione con cui la sagoma del veicolo torna, non più punto per punto (prima il veicolo poteva finire fuori di decine di centimetri).',
'Allinea il disegno: il simbolo del punto d\'urto (e della posizione di quiete, delle macchie, dei detriti…) va con il suo punto P dove dicono le misure; prima si spostava solo il punto.',
'Triangola: un punto sulla retta della base (le due distanze sommate danno la base, entro 2 cm) è accettato; prima risultava «distanze troppo corte».',
'Telefono e tablet: le misure scritte con la virgola nei campi numerici (base, distanze, altre misure, misure degli oggetti) si leggono sempre; su iPhone un valore come «5,30» poteva andare perso senza avviso.',
'Autodiagnosi: tre prove nuove, 98 in tutto.'
] },
{ build: 279, data: '2026-11-13', voci: [
'Punti dei veicoli sui mozzi delle ruote, dove di solito si prendono le misure: auto, furgoni e mezzi pesanti 1 e 2 sull\'asse anteriore, 3 e 4 su quello posteriore; tutti i mezzi a due ruote (moto, ciclomotori, scooter, bici e monopattini) tre punti: 1 mozzo anteriore, 2 mozzo posteriore, 3 estremità del manubrio, anche quando sono a terra; il fianco su cui il mezzo è adagiato (Posizione: «Adagiato sul fianco destro/sinistro») è scritto a parte, nella riga del veicolo dell\'atto; gli autosnodati anche sull\'asse di mezzo. Nelle proprietà del veicolo, «Punti sui», si può tornare agli spigoli della sagoma. L\'atto, il Rilievo dei punti e le misure guidate dicono di che punto si tratta («A1 mozzo anteriore sinistro», «B1 mozzo della ruota anteriore»); le tavole già fatte tengono i loro punti, con il loro nome giusto.',
'Punto d\'urto, posizione di quiete, macchie, detriti e gli altri punti utili: la sigla scritta in «Etichetta» (per esempio U) diventa il nome del punto nelle misure guidate, nel Rilievo dei punti, nell\'atto e in legenda, anche nelle misure già prese. Senza sigla resta P1, P2… Le proprietà del simbolo dicono come si chiama il punto; una sigla già usata da un caposaldo, da un veicolo o da un altro punto non vale e il programma lo dice.',
'Legenda: i simboli con un\'etichetta compaiono uno per uno con la loro lettera («T1 — albero», «U — punto d\'urto»), sia nella legenda della planimetria sia in quella disegnata sulla tavola.',
'Anteprima di stampa: nuove spunte per le firme dei verbalizzanti (senza, il riquadro sparisce e il disegno ha più spazio), luogo e comune, stato (bozza o definitivo). Si possono togliere anche la freccia Nord del disegno e la filigrana BOZZA prima della chiusura del rilievo.'
] },
{ build: 278, data: '2026-11-13', voci: [
'Disegni grandi: trascinando un oggetto vicino al bordo della tavola (spostandolo, allungandolo da una maniglia o disegnandone uno nuovo) la vista scorre da sola in quella direzione finché il dito resta lì, piano all\'inizio e più svelta sul bordo; l\'oggetto resta sotto il dito. Si ferma appena si alza il dito o ci si allontana dal bordo.',
'Calamita fra elementi uguali: recinzione con recinzione, guard-rail con guard-rail, muro, siepe, new jersey, strisce… Avvicinando l\'estremità di uno a quella di un altro dello stesso tipo (circa 24 pixel) si attaccano: spostandolo, allungandolo dalla maniglia (l\'altra estremità resta ferma e l\'elemento ruota quel poco che serve) o disegnandone uno nuovo che parte o arriva lì. Un cerchio verde con «calamita» mostra l\'aggancio. Elementi diversi non si attaccano fra loro.',
'Misure guidate: punto d\'urto, punto d\'investimento, posizione di quiete, macchie, terriccio, detriti, parti di veicolo, oggetti a terra, casco, targa, persone e animali diventano da soli punti di rilievo P (con il loro nome, es. «P1 punto d\'urto») e si misurano dai capisaldi come gli altri punti. Simbolo e punto si spostano insieme; cancellando il simbolo il suo punto P sparisce, se non ha ancora misure.'
] },
{ build: 277, data: '2026-11-13', voci: [
'Col dito si prendono gli oggetti sottili: una recinzione, un guard-rail, un muro, una linea a terra, una quota o un simbolo piccolo sopra un\'area verde, un edificio o una strada si selezionano toccandoli vicino (circa mezzo centimetro), anche se curvati, senza dover ingrandire. Toccando in mezzo all\'area si prende l\'area.',
'Pizzico per ingrandire e rimpicciolire: l\'oggetto selezionato resta selezionato (prima il primo dito «toccava» l\'area sotto e la selezione si perdeva).',
'Aspetto chiaro: la barra del fascicolo fotografico è chiara e «‹ Torna al disegno» e il titolo si vedono (prima erano scuri su fondo scuro). Controllate anche le altre schermate.',
'Telefono: quando si apre la tastiera (la lettera di un punto fisso, un nome, una misura) la barra in basso (Oggetti, Proprietà, Annulla…) e la riga di stato si tolgono, e in alto restano solo le icone, intere: prima con lo schermo accorciato i tasti si stringevano e i nomi si tagliavano. Chiusa la tastiera torna tutto com\'era.'
] },
{ build: 276, data: '2026-11-13', voci: [
'Cambiando la base, le misure guidate partono dai capisaldi scelti: le misure ancora da prendere preparate per la base di prima si tolgono e si rifanno (restano quelle già misurate e le distanze di controllo aggiunte con «＋ da…»). Il caposaldo che esce dalla base diventa un caposaldo aggiunto e si misura per primo.',
'Misure guidate: una distanza fra due capisaldi non si chiede più due volte (prima «X→Y» e poi «Y→X»). Vale nei due versi, e conta anche la base di prima: cambiando la base, il caposaldo che ne esce non si rimisura dall\'altro caposaldo della vecchia base.',
'Misure guidate: la schermata finale ha la ✕ in alto e su iPhone si ferma sopra le barre di Safari, così i pulsanti «Chiudi» e «Torna al rilievo dei punti» si raggiungono sempre; se un dato inatteso impedisce di mostrarla, compare comunque come uscire (le misure prese restano salvate).',
'Telefono, «Altre misure»: niente più campi fuori dallo schermo. La riga per aggiungere va su due righe e ogni misura è una scheda con il valore in alto e «Che cosa» sotto, a tutta larghezza.',
'«⇄ Cambia base» si trova subito: nel Rilievo dei punti è un pulsante sotto la riga della base (prima una scritta grigia), e nelle misure guidate, quando si misura la base, il pulsante «⇄ Cambia base: scegli altri capisaldi» porta diritto alla scelta dei due capisaldi.'
] },
{ build: 275, data: '2026-11-13', voci: [
'Misure guidate: un caposaldo aggiunto si misura per primo da ogni caposaldo della base (A → C, poi i punti dei veicoli; B → C, poi i punti), invece che dopo tutti gli spigoli.',
'Misure guidate: il terzo, quarto… caposaldo compare sempre, anche se la base non era mai stata scelta nel pannello Misure (capitava sul telefono): la base sono i primi due capisaldi.',
'Fascicolo fotografico: spunta «Inserisci il comandante» nella copertina; tolta, qualifica e nome del comandante non compaiono né nel PDF né in Word.',
'Fascicolo fotografico sul telefono: la didascalia sta sotto la foto a tutta larghezza (prima era una colonnina stretta); su iPhone la data non esce più dal riquadro; menu a tendina con lo stesso aspetto degli altri campi; scrivendo, iPhone non ingrandisce più la pagina.',
'Tema scuro: si vede di nuovo il tasto per spegnere o accendere la voce nelle misure guidate (e gli altri tasti con le icone, che non hanno più il nero di sistema).',
'Telefono: toccando un oggetto la barra dei comandi (ruota, duplica, elimina, ⋯ per le proprietà) compare subito, non più solo al secondo tocco.',
'iPhone e iPad: il pizzico per ingrandire e ridurre è più fluido e non manda più in tilt la schermata (lo zoom di tutta la pagina è bloccato; un dito «perso» da iOS non falsa il pizzico seguente).'
] },
{ build: 274, data: '2026-11-12', voci: [
'Protezione dei dati: i dati delle persone (conducenti, proprietari, passeggeri, pedoni, testimoni, patenti, assicurazione, firme e foto dei documenti) restano sul dispositivo per 30 giorni dall\'ultima modifica della tavola, poi si cancellano da soli da ogni copia: bozza, versioni di sicurezza, tavole salvate nell\'app, bozze messe da parte, versioni dei file e archivio delle foto; nell\'app Android anche le foto dei documenti nella galleria (RILSIN/Documenti). Restano disegno, misure, foto della scena e dati tecnici dei veicoli.',
'Qualche giorno prima l\'app avvisa con l\'elenco delle tavole: «Tienili altri 30 giorni» oppure salvale come file. Dopo l\'aggiornamento ogni tavola ha comunque 30 giorni.',
'Guard-rail a scelta sui tratti di strada: nelle proprietà, sezione «Guard-rail», a destra, a sinistra o su entrambi i lati (guardando verso la fine del tratto), anche solo fra due distanze dall\'inizio («Da» e «A»). Sta fuori dalla banchina e dal marciapiede.',
'Curve: il guard-rail si mette anche «a destra» o «a sinistra» (oltre che sul lato esterno o interno della curva) e anche solo su un pezzo del tracciato, da… fino a… metri.',
'Scheda Sinistro rivista: icone più grandi e leggibili in tutta la tavolozza (si inquadrano sul disegno vero); persona a terra e cadavere sdraiati nell\'icona; il cadavere è la sagoma del corpo (contorno scuro, interno chiaro) e non più una figura nera uguale alla persona; «Parte di veicolo» è un pezzo di carrozzeria e non più uguale a «Oggetto disperso» (ora una scatola); detriti a schegge spigolose; animale più riconoscibile.',
'Nuova voce «🧹 Dati personali sul dispositivo» (menu Applicazione): togli subito i dati personali dalla tavola aperta e dalle sue copie, oppure pulisci tutto il dispositivo. I file salvati fuori dall\'app e l\'archivio condiviso dell\'ufficio non si toccano.'
] },
{ build: 273, data: '2026-11-12', voci: [
'Controllo dei veicoli rubati sistemato: la risposta del Ministero si legge anche se scritta con parole diverse; dopo un codice di controllo sbagliato il nuovo tentativo funziona (prima il vecchio avviso nascondeva il risultato); se il sito non risponde lo si dice; ↻ chiede davvero un\'altra immagine. Una risposta che RILSIN non riconosce compare tra virgolette, da leggere.',
'Nuova verifica dalla targa: classe ambientale (Euro) ed emissioni di CO2, dal Portale dell\'Automobilista, gratis. Entra in «Verifica tutto» e i dati vanno da soli nei nuovi campi della scheda del veicolo.',
'Numero di polizza: nessuna banca dati pubblica e gratuita lo dà; resta la foto del documento assicurativo (anche il certificato digitale sul telefono della parte) o la richiesta con i canali di servizio.',
'Cartelli ridisegnati come quelli veri, ricalcando le figure ufficiali del Regolamento: passaggio a livello con barriere (staccionata), banchina pericolosa (auto che scivola dal bordo), incrocio con precedenza a destra (croce a X), intersezione con diritto di precedenza, curve, doppia curva, strettoia, bambini, attraversamento ciclabile (ciclista in sella), doppio senso di circolazione (freccia a sinistra verso il basso, come in Italia), transito vietato ai pedoni (senza barra), transito vietato agli autoveicoli (auto vista di fronte), percorso pedonale (una sola persona), percorso pedonale e ciclabile (pedone sopra la bicicletta), ospedale (letto con croce rossa).',
'Cartelli per autostrade e cantieri (Segnaletica): nel gruppo «Autostrada» limiti 130, 110 e 90, inizio e fine autostrada, preavviso di uscita con il nome scritto da te (anche su due righe), pannello di distanza («300 m»), galleria, piazzola di sosta e con SOS, colonnina SOS, telefono, pannelli integrativi per ghiaccio e per pioggia; nel gruppo «Cantieri e corsie» corsia di destra o di sinistra chiusa, corsie disponibili, carreggiata chiusa, rientro in carreggiata, variazione corsie, uscita obbligatoria e coda. Fra i pericoli anche forte vento laterale, caduta massi e strettoie asimmetriche; fra i divieti il divieto di sorpasso per i mezzi pesanti.',
'Limite di velocità e divieto di sorpasso: il bordo rosso non esce più dal cartello (sembrava ottagonale); «zona» del cartello Zona 30 in minuscolo, come quello vero.',
'Legenda laterale più pulita: tolta la spiegazione in alto, restano solo le voci.',
] },
{ build: 272, data: '2026-11-11', voci: [
'Legenda laterale rifatta: ogni voce come esce in stampa, con la sua sagoma; un tocco sul nome per cambiarlo, ↺ per tornare al nome automatico, l\'occhio per togliere la voce o rimetterla; in fondo le voci aggiunte a mano.',
'La legenda disegnata sulla tavola segue le scelte della legenda laterale (nomi, voci tolte e aggiunte), così le due legende dicono le stesse cose. Nelle sue proprietà si possono ancora fare scelte solo sue.',
'Nelle legende i veicoli compaiono senza la freccia di marcia e senza le zone dei danni.',
'Autodiagnosi: una prova nuova, 91 in tutto.'
] },
{ build: 271, data: '2026-11-11', voci: [
'Stampa dei disegni grandi (per esempio 100 m di strada): sul foglio le scritte sono almeno di 2,5 mm (nomi delle vie, quote, lettere, testi), le linee almeno di 0,15 mm e i simboli almeno di 3,5 mm; legenda e tabella misure disegnate si ingrandiscono intere, senza sovrapporsi. Si spegne con «Simboli e scritte leggibili».',
'Con la disposizione automatica, se la fascia in basso lascia al disegno una scala più grande della colonna, si usa la fascia: la strada di 100 m della prova passa da 1:750 a 1:400.',
'Anteprima di stampa: toccando il foglio si vede in grande, per controllare scritte e linee prima di stampare.',
'Tavolozza «Misure e note»: la lettera del caposaldo non è più tagliata.',
'Autodiagnosi: una prova nuova, 90 in tutto.'
] },
{ build: 270, data: '2026-11-11', voci: [
'iPhone e iPad: la stampa della planimetria ora funziona. L\'app installata dalla schermata Home non riesce ad aprire la stampa del sistema, quindi «Stampa o salva il PDF» prepara il foglio A4 come PDF a grandezza vera (la scala resta giusta) e apre il menu Condividi: «Stampa» per stamparlo, oppure «Salva su File», Mail, AirDrop.',
'Autodiagnosi: una prova nuova per il PDF della planimetria, 89 in tutto.'
] },
{ build: 269, data: '2026-11-11', voci: [
'Stampa della planimetria, «Disposizione del foglio»: si sceglie se stampare la legenda; senza legenda i riquadri stanno affiancati in una fascia bassa e il disegno guadagna spazio (in orizzontale da 197×175 a 271×152 mm, in verticale da 184×190 a 184×239 mm).',
'Si sceglie anche dove stanno legenda e riquadri (automatica, colonna a destra o a sinistra, fascia in basso o in alto) e l\'ordine dei riquadri (Comando e logo, dati del rilievo, scala e Nord, firme) con le frecce ↑ ↓. Le scelte restano per le tavole seguenti; «Ripristina tutto» torna a quelle di partenza.',
'Autodiagnosi: una prova nuova per la disposizione del foglio, 88 in tutto.'
] },
{ build: 268, data: '2026-11-11', voci: [
'Stampa in scala: la foto aerea di sfondo non fa più ridurre la scala (prima, essendo molto più grande del sinistro, portava per esempio da 1:100 a 1:750). Ora riempie l\'area del disegno e si ritaglia ai bordi. Se il disegno stesso non sta nel foglio la scala si riduce ancora, ma nelle opzioni di stampa c\'è «Mantieni sempre la scala scelta»: la scala resta quella e si taglia ciò che esce dalla cornice tratteggiata.',
'Fasce curve: guard-rail, new jersey, barriera antirumore, marciapiede, banchina, spartitraffico, pista ciclabile, muro, siepe, recinzione, binari, canale e fosso si piegano ad arco trascinando il pallino arancio, oppure scrivendo la freccia in metri nelle proprietà. Le estremità restano ferme.',
'Segnali di pericolo: le figure che uscivano dal triangolo (animali domestici e selvatici, banchina pericolosa, curve, bambini, passaggio a livello e altre) sono ridimensionate e stanno dentro, con un margine misurato.',
'Telefono: nella tavolozza i nomi lunghi non escono più dalla scheda (la scheda si allunga quanto serve).',
'Autodiagnosi: due prove nuove, 87 in tutto.'
] },
{ build: 267, data: '2026-11-11', voci: [
'Ridimensionamento corretto: aree (verde, piazzale, ghiaia, zebrata), edifici, isole, stalli, strade, fasce, strisce e immagini si allungano dal lato che si trascina e il lato opposto resta fermo, anche se l\'oggetto è ruotato. Prima crescevano da tutte e due le parti e andavano riposizionati a mano.',
'Maniglie anche a metà dei lati, per allungare in una sola direzione. Con Alt premuto si ridimensiona attorno al centro. Simboli, testi, rotatorie e veicoli continuano a crescere attorno al loro centro.',
'Area verde, piazzale, ghiaia e zebrata: nelle proprietà ora ci sono larghezza e profondità, da scrivere.'
] },
{ build: 266, data: '2026-11-11', voci: [
'Legenda della planimetria su misura: nel pannello di destra, in fondo, «Legenda della planimetria» elenca le voci che si stampano nel riquadro del foglio. Si toglie la spunta per non stampare una voce, si scrive un nome per cambiarla (vuoto = quello automatico) e si aggiungono voci a mano; «Torna alla legenda automatica» annulla tutto. Le scelte restano con la tavola.',
'La legenda disegnata sulla tavola continua ad avere le sue scelte, nelle sue proprietà.',
'Autodiagnosi: una prova nuova per la legenda, 85 in tutto.'
] },
{ build: 265, data: '2026-11-11', voci: [
'Pagina iniziale: «Riprendi il disegno lasciato in sospeso» mostra una piccola immagine del disegno, così si riconosce a colpo d\'occhio quale rilievo è.',
'Più leggibile, soprattutto all\'aperto: nel pannello delle proprietà e nella tavolozza le scritte più piccole sono di un punto più grandi, i titoli delle sezioni e le etichette dei campi hanno più contrasto, il grigio più chiaro è meno sbiadito.'
] },
{ build: 264, data: '2026-11-11', voci: [
'Aspetto: le icone di menu, pulsanti, finestre e avvisi sono ora disegni a linee nello stesso stile della barra in alto, al posto delle emoji (che cambiavano aspetto fra Android, iPhone e Windows e sui telefoni vecchi uscivano come quadratini). Il telemetro e il raddrizzamento hanno un\'icona loro.',
'Tavolozza: ogni oggetto ha un\'anteprima a tutta larghezza in cima alla scheda, color carta come la tavola (asfalto per la segnaletica bianca), al posto dei riquadretti chiari; la ricerca ha la lente disegnata.',
'Pannello di destra: la legenda è chiusa di partenza (sulla tavola c\'è già quella da stampare) e lascia più spazio alle proprietà; un clic su «Legenda · n voci» la apre o la chiude, e la scelta resta.',
'Autodiagnosi: una prova nuova per le icone, 84 in tutto.'
] },
{ build: 263, data: '2026-11-11', voci: [
'Misure guidate, controllo col disegno: sotto il valore «sul disegno circa 5,2 m»; se il numero scritto è molto diverso l\'app chiede di controllarlo (cifre scambiate, virgola dimenticata). Se è giusto basta premere di nuovo Invio.',
'Lettura a voce: l\'app dice la misura da prendere, quando cambiare caposaldo, la misura registrata («5 metri e 12») e se qualcosa non torna. Voce del telefono, senza internet; accesa su telefono e tablet, si spegne con l\'altoparlante in alto.',
'Terza distanza: se il triangolo di un punto è schiacciato o poco favorevole, l\'app propone la distanza da un terzo caposaldo (il migliore per quel punto). Si sceglie: «Sì, misura» oppure «No, va bene così».',
'Ripeti: quando le distanze di un punto non tornano, il tasto «↺ Ripeti» porta direttamente alla misura sbagliata (con il valore di prima in vista) e poi torna dove si era; anche dal riepilogo finale.',
'Autodiagnosi: una prova nuova, 83 in tutto.'
] },
{ build: 262, data: '2026-11-11', voci: [
'Misure guidate: la piantina del veicolo mostra sempre tutta la sagoma e tutti i punti numerati, anche sui telefoni e con i veicoli lunghi; i numeri stanno fuori dalla sagoma e il veicolo è più grande.'
] },
{ build: 261, data: '2026-11-11', voci: [
'Telemetro laser Bluetooth, per chi lo possiede: Bosch GLM della serie C (GLM 50 C, 50-27 C, 100-25 C…) o Leica DISTO con Bluetooth. Altro, Rilievo, «📏 Telemetro laser Bluetooth» (o il pulsante nelle misure guidate): «Cerca il telemetro», poi il suo nome.',
'Con le misure guidate aperte ogni misura presa col telemetro entra da sola nella misura corrente (al centimetro) e si passa alla seguente, con il controllo immediato; altrimenti va nella casella selezionata e il cursore passa alla seguente. In basso il nome del telemetro collegato: toccandolo lo si scollega.',
'Funziona nell\'app Android (la prima volta chiede il permesso «Dispositivi nelle vicinanze») e con Chrome o Edge su PC e Android dal sito https. Non su iPhone e iPad: Apple non permette il Bluetooth alle app web. Sul Leica l\'unità di misura deve essere il metro.',
'Autodiagnosi: una prova nuova per il telemetro, 82 in tutto.'
] },
{ build: 260, data: '2026-11-11', voci: [
'Corsie di immissione e di uscita rifatte come nella realtà: la rampa che arriva (o se ne va) di sbieco, la cuspide zebrata fra rampa e carreggiata, il tratto parallelo con la freccia e la scritta «corsia di accelerazione» o «di decelerazione», il raccordo in cui la corsia si chiude (o si apre), con la striscia tratteggiata larga verso la carreggiata e quella di margine continua all\'esterno.',
'Aggancio automatico: trascinando la corsia vicino al bordo di una strada, si mette da sola sulla striscia di margine del lato giusto e nel verso di marcia di quel lato (anche sopra la corsia di emergenza delle autostrade). Nelle proprietà: angolo della rampa, lunghezza della cuspide e del raccordo, scritta sì o no e il tasto «🧲 Aggancia alla strada».',
'Le corsie delle tavole già fatte restano com\'erano; nelle proprietà «Rifalla completa» le trasforma nel disegno nuovo.',
'Autodiagnosi: una prova nuova per le corsie, 81 in tutto.'
] },
{ build: 259, data: '2026-11-11', voci: [
'Autostrade: nella scheda Strade il gruppo «Autostrada», con carreggiata autostradale a 2 o a 3 corsie (corsia di emergenza a destra, banchina interna a sinistra), autostrada 2+2 con new jersey, 3+3 con doppio guard-rail, curva autostradale e piazzola di sosta. Misure di partenza: corsie 3,75 m, emergenza 3,00 m, banchina interna 0,70 m.',
'Corsia di emergenza su ogni strada per corsie e sulle curve a raggio misurato: nelle proprietà, campo «Corsia emergenza» (0 = nessuna). Prende il posto della banchina alla destra di ogni senso di marcia, con la scritta sulla tavola. Lo spartitraffico può essere rialzato con aiuola, new jersey o doppio guard-rail.',
'Elementi nuovi: barriera antirumore e attenuatore d\'urto (Strade, Barriere stradali); triangolo di pericolo, freccia luminosa / carrello segnaletico e pannello a messaggio variabile con il testo mostrato (Arredo, Segnalazione del sinistro e cantieri).',
'Autodiagnosi: una prova nuova per le autostrade, 80 in tutto.'
] },
{ build: 258, data: '2026-11-11', voci: [
'Panoramica a 360° ripresa direttamente da RILSIN: Altro, Rilievo, «🌐 Panoramica 360°», «📸 Riprendi ora con RILSIN». Si apre la fotocamera con dei pallini bianchi: porti un pallino al centro del cerchio, stai fermo un attimo e lo scatto parte da solo. 24 foto (16 attorno all\'orizzonte e 8 più in basso, per l\'asfalto), circa un minuto; le scritte dicono da che parte girare. Alla fine RILSIN unisce le foto e chiede di toccare sulla tavola il punto in cui eri.',
'RILSIN misura da solo l\'ampiezza dell\'obiettivo del telefono confrontando le foto vicine; su Android la bussola orienta il segnaposto (con la freccia del Nord sulla tavola). Le foto si uniscono secondo i sensori: dove si toccano possono vedersi piccole imperfezioni, soprattutto su oggetti vicini o in movimento. Resta possibile scegliere una panoramica già fatta (fotocamera a 360°, la qualità migliore).',
'App Android: ora chiede il permesso della fotocamera, la prima volta che si fa una ripresa o una foto (serve per la panoramica dentro l\'app). La fotocamera si usa solo dentro RILSIN, mai per un sito.',
'Autodiagnosi: una prova nuova per la ripresa a 360°, 79 in tutto.'
] },
{ build: 257, data: '2026-11-11', voci: [
'Panoramiche a 360° della scena (Altro, Rilievo, «🌐 Panoramica 360°»): si sceglie la foto a 360° (fotocamera a 360°, Photo Sphere o Panorama di Android, Pano di iPhone) e si tocca sulla tavola il punto da cui è stata fatta. Compare il segnaposto viola P1, P2… con lo spicchio che indica dove guarda il centro della foto.',
'La panoramica si guarda a tutto schermo e si gira col dito (due dita per avvicinare), anche senza rete; in alto dice verso dove si guarda, se sulla tavola c\'è la freccia del Nord. Serve a tornare sul posto quando la scena non c\'è più: che cosa vedeva un conducente, se un segnale era visibile, dov\'era un ostacolo.',
'«📷 Aggiungi questa vista al fascicolo»: l\'inquadratura del momento diventa una foto del fascicolo, con la didascalia già scritta (es. «Vista dalla panoramica P1, verso Nord-Est»). La panoramica intera non si stampa: resta nel dispositivo, nel file della tavola e nella copia di sicurezza, come le foto dei documenti.',
'Le foto delle fotocamere a 360° che registrano l\'orientamento si girano da sole sulla tavola (con la freccia del Nord); per i panorami «a striscia» RILSIN chiede quanto giro si è fatto.',
'Autodiagnosi: una prova nuova per le panoramiche, 78 in tutto.'
] },
{ build: 256, data: '2026-11-11', voci: [
'Schermata di apertura: il logo è animato. Le due strade si disegnano dal centro, il veicolo blu e quello verde arrivano all\'incrocio e compare il punto d\'urto rosso, con un\'onda che si allarga e poi pulsa piano. Sui telefoni impostati con «riduci animazioni» il logo resta fermo.'
] },
{ build: 255, data: '2026-11-11', voci: [
'Schizzo collaudato con 800 disegni simulati come fatti col dito (tratti tremolanti, inizi e fine imprecisi, a zoom diversi): croci, incroci a T, strade oblique dal centro o che attraversano l\'incrocio, prosecuzioni, rotatorie e strade aggiunte alla rotatoria. Corretti i casi in cui qualcosa spariva o si deformava:',
'— con la vista lontana, due strade corte che si incrociano avevano le punte vicine e venivano unite in un angolo: ora, se si attraversano, restano un incrocio;',
'— la «punta» che sborda oltre un incrocio e viene tagliata è al massimo di 12 m e di circa 1 cm sullo schermo (con la vista lontana poteva arrivare a 24 m e tagliare un braccio vero);',
'— un cerchio disegnato con la vista ravvicinata poteva essere preso per strisce pedonali: ora è una rotatoria;',
'— una strada che arriva a filo della rotatoria senza entrarci risultava «dentro la rotatoria» e non veniva aggiunta: ora si collega.',
'Autodiagnosi: i casi trovati nel collaudo sono entrati nelle prove.'
] },
{ build: 254, data: '2026-11-11', voci: [
'Schizzo, incroci con strade corte: due strade che si incrociano a metà venivano prese per un pezzo che prosegue l\'altro e fuse in una curva sola, oppure mezza strada veniva tagliata come una «punta» che sborda; anche una strada obliqua aggiunta su un incrocio poteva far sparire un braccio. Ora l\'incrocio resta tale, e una strada che parte da un incrocio è un braccio nuovo (si unisce a un\'altra solo se la prosegue quasi dritta).',
'Schizzo, rotatoria (cerchio sopra un incrocio): ogni strada che ci arriva si divide sul cerchio e diventa un braccio, anche obliqua o un po\' fuori centro; una strada curva resta curva oltre il braccio. Prima una strada poteva sparire o diventare un braccio dritto.',
'Schizzo: una strada disegnata dopo fino alla rotatoria (o che la attraversa) si collega da sola: diventa un suo braccio, o un braccio corto con la strada attaccata se arriva di sbieco o in curva.',
'Informazioni, pagina di presentazione e licenza: tolta la frase sull\'applicativo non distribuito dall\'Arma.',
'Autodiagnosi: una prova nuova per incroci e rotatorie dello schizzo, 77 in tutto.'
] },
{ build: 253, data: '2026-11-11', voci: [
'PC, RILSIN installato come app da Edge o Chrome (dal sito, icona «Installa app» nella barra dell\'indirizzo): una tavola salvata si apre con un doppio clic sul file, o con il tasto destro, «Apri con», RILSIN, come un documento di Word. Se RILSIN è già aperto la tavola arriva in quella finestra; se quella aperta ha modifiche non salvate, prima lo chiede. Restano gli avvisi di Apri (tavola di un collega, salvata con una versione più nuova). Il primo Salva chiede il permesso di scrivere nel file.'
] },
{ build: 252, data: '2026-11-11', voci: [
'Pagina di presentazione di RILSIN: axeleuse.github.io/rilsin/presentazione.html. Dice che cosa fa l\'app, come si installa su Android, iPhone, iPad e PC, con le novità delle ultime versioni, la guida e i contatti. È il link da passare ai colleghi; l\'app dal sito resta allo stesso indirizzo di prima.',
'App per Android scaricabile anche dalla pagina di presentazione (tasto «Scarica per Android»), sempre all\'ultima versione. Resta disponibile anche sul canale Telegram.',
'Diritti d\'autore: sul sito il file di licenza «Tutti i diritti riservati». L\'app si usa gratuitamente; il codice non si può copiare, modificare o ripubblicare senza il permesso dell\'autore.',
'Nome dell\'autore senza grado (MANZONI Alessandro) nell\'app, nella guida e sul sito. Nella guida la schermata della tavola è aggiornata.'
] },
{ build: 251, data: '2026-11-11', voci: [
'App Android: Salva non funzionava e mancavano «Esporta la tavola» e «Condividi». Le versioni recenti di Android dichiarano la finestra «Salva con nome» del PC, che nell\'app non si apre: RILSIN credeva di essere su un PC. Ora sul telefono le tavole si salvano sempre nel dispositivo e i tasti Esporta e Condividi sono tornati.',
'Configurazione iniziale (Dati del Comando): sul telefono la finestra ora scorre e i tasti «Salta per ora» e «Salva e continua» restano sempre visibili in fondo, grandi da toccare.',
'Segnala un problema più a portata di mano: nel menu iniziale, in Altro (Applicazione) e in cima alle Informazioni, oltre che nel menu del PC.',
'Informazioni: nuova sezione «Sostieni RILSIN», più chiara. Nel menu iniziale il tasto «Sostieni RILSIN» porta lì.',
'Foto di sfondo: «✂ Ritaglia» nelle proprietà (e in Altro, Foto aerea). Si trascinano gli angoli e i lati del riquadro; la parte tenuta resta esattamente al suo posto, in scala e con la stessa rotazione, quindi la calibrazione non si perde. Annulla la riporta intera.',
'Foto di sfondo bloccata: un tocco sullo sfondo, con nulla di selezionato, mostra «🔒 Sfondo bloccato» con il tasto «🔓 Sblocca». Nelle proprietà i tasti «Blocca lo sfondo» / «Sblocca lo sfondo» al posto della casella; anche Altro, Foto aerea, li propone.',
'Veicoli sopra la foto di sfondo: un tocco vicino al veicolo (o a un punto, un segnale…) prende quello e non più lo sfondo. Col dito lo sfondo prima si seleziona e si sposta solo con un secondo trascinamento, così non si sposta più per sbaglio.',
'Frecce di marcia dei veicoli più lunghe (quasi quanto il veicolo, almeno 3,5 m) e semitrasparenti: con veicoli vicini le frecce che si incrociano non coprono più il disegno e si capisce dove punta ciascuna.'
] },
{ build: 250, data: '2026-11-10', voci: [
'Apri, con più di 5 tavole nel telefono: compaiono tutte, con un campo di ricerca. Si cerca per nome, via, comune, data, numero di protocollo, targa o nome di conducenti, proprietari e pedoni (es. «AB123», «Rossi», «via roma 08/11»).',
'Nome proposto al primo salvataggio: data del sinistro e luogo presi dall\'intestazione (es. «Sinistro 08/11/2026 Via Roma»), invece della sola data di oggi. Si può sempre cambiare.'
] },
{ build: 249, data: '2026-11-10', voci: [
'Scambio dati, «✍ Firme per ricevuta sullo schermo»: quando consegni la copia, la parte firma con il dito sul telefono. La firma, con la data e l\'ora della consegna, entra nel documento al posto della riga «Per ricevuta»; lo stesso per la firma dell\'operatore. Vale solo per la persona con cui è stata presa: se il nome cambia, torna la riga da firmare a penna.',
'Promemoria della copia di sicurezza: se le tavole del telefono non sono state copiate da più di una settimana e qualcuna è cambiata, dopo il salvataggio compare il tasto «💾 Fai la copia» (al massimo una volta al giorno). In Informazioni, Memoria, la data dell\'ultima copia.'
] },
{ build: 248, data: '2026-11-10', voci: [
'iPhone e iPad: con più veicoli sulla tavola, aggiungendone uno ricomparivano quelli eliminati, ed eliminandone uno sparivano tutti. Era un difetto di ridisegno di Safari con l\'ombra sfumata di veicoli ed edifici: su iPhone, iPad e Safari l\'ombra ora è disegnata in modo semplice e la tavola mostra sempre quello che c\'è davvero.',
'Più sicurezza sui dati: ogni oggetto della tavola ha sempre un identificativo suo. Se una tavola ne avesse due uguali (e quindi eliminandone uno sparirebbero entrambi), all\'apertura vengono separati da soli.'
] },
{ build: 247, data: '2026-11-10', voci: [
'Guida PDF: ora si apre anche sui telefoni. Nell\'app Android va al lettore PDF del telefono (prima non era nemmeno inclusa nell\'app); su iPhone e iPad il sito riapriva l\'app invece del manuale.',
'Proprietà: tutte le spiegazioni sotto i campi sono nascoste e si mostrano con il tasto «Spiegazioni» in testa al pannello (prima alcune, come quella delle corsie, restavano sempre visibili). Restano in vista solo avvisi e risultati.',
'Proprietà delle strade, degli incroci e delle curve: le frecce delle corsie sono disegnate, della stessa misura su ogni telefono (prima la freccia a sinistra poteva uscire più piccola).'
] },
{ build: 246, data: '2026-11-10', voci: [
'Tasto Salva della tavola sul telefono: dal secondo salvataggio la tavola si aggiorna senza finestre, e l\'unico segnale era un messaggio che finiva nascosto dietro i tasti dello zoom, così sembrava che non succedesse nulla. Ora compare ben visibile «✓ Tavola salvata nel dispositivo», con un breve colpetto di vibrazione.',
'iPhone e iPad (app dal sito): Salva e Apri cercavano l\'archivio condiviso dell\'ufficio, che sul sito non esiste, e non salvavano. Ora le tavole si salvano nel dispositivo, come sul telefono Android.'
] },
{ build: 245, data: '2026-11-10', voci: [
'iPhone: i salvataggi di file (esporta la tavola, copia di sicurezza, PNG, Word) non facevano nulla quando il file richiedeva un attimo per essere pronto. Ora compare «📄 File pronto» con il tasto «Salva o condividi»: un tocco apre il menu Condividi, da cui si sceglie «Salva su File».',
'Aspetto in un solo comando (Altro, Vista, «🎨 Aspetto»; sul PC il tasto Aspetto): Scuro, Chiaro, Pieno sole o Notte. Al posto dei comandi separati Pieno sole, Notte e Tema chiaro/scuro.',
'Segnala un problema: si invia per e-mail a rilsin.app@gmail.com, con l\'app di posta del telefono e tutto già scritto.',
'Modalità notte (Altro, Vista; sul PC il tasto Notte): tavola, piantine, foto e documenti attenuati per non abbagliare durante i rilievi notturni. Pieno sole e Notte si escludono.',
'Condizioni di luce nell\'intestazione: «☀ Calcola» scrive giorno, alba o crepuscolo, oppure notte dalla posizione del sole all\'ora del sinistro (senza internet); con il sole basso aggiunge la direzione e il possibile abbagliamento. Si compila da solo quando il GPS rileva la posizione. Va nel cartiglio e nel fascicolo.',
'Informazioni, «🐞 Segnala un problema»: un testo pronto da incollare nel canale con versione, dispositivo ed eventuali errori dell\'app, senza dati delle tavole o dei coinvolti.',
'iPhone e iPad: aggiornamenti molto più leggeri e affidabili. Prima ogni nuova versione riscaricava tutti i 27 MB dell\'app (compreso il lettore dei documenti) in una seconda copia: su iPhone poteva mancare lo spazio o il download si interrompeva chiudendo l\'app, e «Aggiorna ora» non compariva. Ora si scaricano solo i file cambiati, di solito pochi KB, senza doppioni. Quando parte compare «Scarico l\'aggiornamento…»; in Informazioni c\'è «Controlla aggiornamenti».',
'Telefono, iPhone e browser: in Apri, «Copia di sicurezza di tutte le tavole» crea un solo file .zip con tutte le tavole e le loro foto, da conservare fuori dal telefono (Salva su File, Drive, PC); «Ripristina da una copia di sicurezza» le rimette, anche su un telefono nuovo. Le tavole già presenti restano come sono.',
'iPhone, iPad e app dal sito: all\'avvio RILSIN chiede al browser di non cancellare da sé tavole e foto (prima lo chiedeva solo aprendo il fascicolo fotografico). In Informazioni la voce «Memoria» dice quanto spazio occupano e se sono protette.',
'Autodiagnosi: due prove nuove (forme dello schizzo fuori strada, loghi negli atti), 76 in tutto.',
'Timbro del Comando senza testo predefinito: al primo avvio e nelle tavole nuove il campo è vuoto (prima proponeva «LEGIONE CARABINIERI»), con un esempio in grigio; ognuno scrive il proprio Comando o la propria istituzione.',
'Loghi negli atti a scelta: in «Dati del Comando» (primo avvio) e in Dati e misure, Intestazione, si cambiano il logo del Comando (planimetria e cartiglio) e l\'emblema in cima a verbale, fascicolo e scambio dati, oppure si toglie ciascuno («Nessuno»); «Originale» li rimette. Per chi usa RILSIN in un\'altra istituzione. La scelta resta nel dispositivo.',
'iPhone e iPad: le lettere dei veicoli, i numeri dei punti e le altre scritte del disegno sono di nuovo al centro dei loro cerchi (Safari le spostava un po\' in alto).',
'iPhone e iPad: verbale, planimetria, scambio dati e fascicolo si aprono larghi come lo schermo e non più ingranditi; Safari non ingrandisce più da solo i caratteri.',
'Sicurezza (app Android): la pagina dell\'app, che comunica con il telefono, resta sempre dentro RILSIN; qualunque collegamento verso internet si apre nel browser del telefono. I nomi dei file salvati o condivisi vengono ripuliti (niente cartelle nascoste nel nome). Testi nei documenti e nelle finestre protetti in ogni posizione.',
'Schizzo: un tocco su un edificio (o su albero, cartello, testo, strisce, frenata) ora lo seleziona, come i veicoli: tenuto premuto e trascinato si sposta, con le maniglie si gira o si ridimensiona. Prima il trascinamento disegnava una strada.',
'Schizzo: un rettangolo più largo di qualunque veicolo (oltre 4,5 m) fuori strada diventa un edificio e non più un mezzo pesante.',
'iPhone e iPad: anche qui il telefono legge da solo i dati dalla foto di patente, carta di circolazione, carta d\'identità e documento assicurativo, senza internet, con lo stesso lettore dell\'app Android (stessi risultati sulle foto di prova). La prima lettura richiede qualche secondo in più perché si prepara il lettore.',
'iPhone e iPad: RILSIN come app web da Safari («Condividi → Aggiungi alla schermata Home»), con la sua icona, a tutto schermo e anche senza rete. Gli aggiornamenti arrivano da soli: l\'app chiede «Aggiorna ora». Verbale, planimetria, scambio dati e fascicolo si aprono dentro l\'app con «Stampa / PDF»; i file da salvare vanno al menu Condividi (Salva su File, Mail, AirDrop).',
'Guida PDF ricontrollata: in copertina e a piè di pagina la versione è quella dell\'app (2.0, non più 1.2); descritti anche la barra di stato sul telefono, il tasto «ℹ Spiegazioni» delle proprietà e gli edifici tratteggiati.',
'Verifiche RCA, revisione e rubato nell\'app Android senza le pagine dei siti: i siti ufficiali si caricano nascosti dentro RILSIN con tipo di veicolo e targa già scritti (anche la tipologia per la revisione). Un pannello mostra per ciascuno l\'immagine del codice di controllo copiata dal sito e il campo dove scriverlo; con «Verifica tutto» le tre immagini sono insieme. Si scrivono i codici e si preme Verifica: i risultati compaiono nel pannello e poi vanno nella scheda. Se un codice è sbagliato compare la nuova immagine; ↻ ne chiede un\'altra. Il codice lo legge e lo scrive sempre l\'operatore. «Apri la pagina del sito» resta per i casi in cui un sito cambia.',
'Misure guidate: la piantina del veicolo non cambia più dimensione da una misura all\'altra. Il riquadro ha un\'altezza fissa, il veicolo è sempre disegnato orizzontale e alla stessa scala, e la freccia dice da che lato del veicolo sta il caposaldo. In alto marca e targa del veicolo («Veicolo A · Fiat Panda · AB123CD»), prese dalle proprietà o dalla scheda dei coinvolti.',
'Nome della via: si sposta trascinandolo dove si vuole (in Selezione subito; nello schizzo tenendolo premuto un attimo, poi trascinando). Resta inclinato come la strada e segue la strada se questa si sposta; nelle proprietà della strada «Nome della via nella posizione automatica» lo rimette dove lo sceglie l\'app.',
'Verifica copertura RCA: compagnia e scadenza vanno nella scheda; il numero di polizza il servizio pubblico non lo mostra, quindi alla fine «Fotografa il documento assicurativo» (anche il certificato digitale sul telefono della parte) o «Scrivi il numero di polizza». Se un giorno il sito mostrasse anche il numero, verrebbe letto da solo.',
'Misure guidate sul telefono: la schermata si adatta all\'altezza dello schermo. La piantina del veicolo prende lo spazio che resta e sui telefoni più bassi i tasti si stringono un poco: Salta e Indietro restano sempre visibili senza scorrere.',
'Telefono, barra in basso: «📋 Mancano … voci» (che cosa manca prima di lasciare il luogo) e la procedura sono i primi, sempre visibili; tolti strumento e coordinate del puntatore, che al tocco non servono.',
'Schizzo: spostando un veicolo si sposta con lui anche la sua frenata (e la sua freccia), anche con le frecce della tastiera sul PC. Vale anche per le frenate dei disegni già fatti che partono dal veicolo.',
'Carta d\'identità, retro: si legge anche la residenza (via e comune) e la scadenza dalla zona a lettura ottica. Fronte: il comune che l\'ha rilasciata e la scadenza. Si legge anche la vecchia carta cartacea (cognome, nome, nato il, a, residenza e via, numero tipo AT 1234567, comune e scadenza). Dal documento del proprietario anche la sua residenza.',
'Scheda della persona: nuovi campi «Rilasciato da» e «Scadenza» del documento, compilati dalla foto; nei controlli in cima alla scheda l\'avviso se il documento era scaduto il giorno del sinistro; nell\'atto di scambio dati il documento riporta anche chi l\'ha rilasciato e la scadenza.',
'Schizzo: gli oggetti si spostano anche senza uscire dallo schizzo. Caposaldi, punti fissi e punto P del pedone si trascinano direttamente col dito; un veicolo o un altro oggetto si tocca una volta (si seleziona), poi si tiene premuto un attimo (un colpetto di vibrazione) e si trascina. Un tratto che parte subito dal veicolo resta una frenata o una freccia, anche se il veicolo è selezionato; un tocco senza spostamento apre come prima il menu dell\'oggetto.',
'Misure guidate: in alto una piccola piantina del veicolo di cui si parla, con i suoi punti numerati, il punto da misurare in rosso e il nastro tratteggiato dal caposaldo (o una freccia che dice da che parte è il caposaldo).',
'Veicolo aggiunto dopo: quelli presi dalla tavolozza hanno subito i punti numerati, e le misure guidate li aggiungono a quelli che ne erano privi; così anche un veicolo dimenticato entra in «Aggiungi misura». Nel menu del veicolo nello schizzo il tasto «👤 Dati» e nelle proprietà «Scheda completa del veicolo» aprono la sua scheda dei coinvolti, per scrivere i dati o fotografare i documenti.',
'App Android: l\'anteprima del PDF si apre intera sullo schermo e si ingrandisce o rimpicciolisce con due dita.',
'Carta d\'identità: quando le scritte italiana e inglese sono su due righe («LUOGO E DATA DI NASCITA» e sotto «PLACE AND DATE OF BIRTH») luogo e data di nascita si prendono dalla riga giusta, non più dalla scritta inglese.',
'Foto dei documenti scattate con il telefono: restano anche nella galleria, cartella RILSIN/Documenti, per ogni uso futuro (sempre fuori dal fascicolo fotografico).',
'Tolto il servizio di verifica a pagamento: le verifiche usano solo i siti pubblici e gratuiti.',
'Lettura dei documenti: un documento capovolto e storto si rilegge girato; le parole della stessa riga separate dal lettore si riuniscono; i campi si riconoscono anche con il punto mancante («2 MARIO»), con l\'etichetta su una riga e il valore sotto, con «R0ma», «AMB1/B», «Pofizza», date senza barre e la M letta come W (corretta con il codice fiscale). Su foto di prova difficili i dati giusti nella scheda passano dall\'87% al 97,5%.',
'Lettura dei documenti potenziata: il telefono raddrizza da solo il documento inclinato, ingrandisce la zona del testo se è lontano, corregge contrasto, buio e riflessi e rilegge le righe incerte. Su foto di prova rovinate gli errori sui caratteri scendono dal 5,5% allo 0,2%.',
'Controlli sui dati, senza internet, in cima alle schede: codice fiscale con nome, nascita, sesso e luogo; assicurazione e patente rispetto al giorno del sinistro; categoria di patente e tipo di veicolo; scadenza della revisione calcolata dalle date; telaio e marca; targa e tipo di veicolo. Dalla carta di circolazione si legge anche la prima immatricolazione.',
'Carta di circolazione: il telaio (campo E) si legge anche quando il lettore confonde O e 0 o lo spezza; dal campo C.2.3 anche la residenza del proprietario. Nella scheda il campo si chiama solo «Telaio».',
'Proprietario: nella sua parte della scheda i tasti per fotografare la carta di circolazione e il suo documento d\'identità; i dati letti vanno nei campi del proprietario.',
'Verifiche: «Verifica tutto» apre di seguito copertura RCA, revisione e rubato; scrivi solo il codice di controllo di ciascun sito. La finestra si chiude da sola appena il risultato è letto. Compagnia, scadenza e la nuova parte «Revisione» (data, esito, km) si riempiono da sole nei campi vuoti; un riepilogo finale segnala i dati diversi da quelli già scritti.',
'Schizzo, strade oblique: un innesto di sbieco (anche ad angolo stretto) non cancella più un pezzo del bordo opposto della strada principale e non lascia più un dente squadrato fuori dall\'asfalto; viene riconosciuto come incrocio a T.',
'Schizzo: una linea tracciata sopra una strada già disegnata e oltre il suo capo la allunga fin dove arriva (anche da tutte e due le parti); se dopo il capo la linea piega, la strada prosegue con una curva. Una linea tutta sopra la strada non aggiunge nulla; una che se ne stacca di lato è una diramazione.',
'Menu iniziale: ogni bozza non salvata ha il cestino per eliminarla (con conferma). La bandiera in alto arriva fino al bordo dello schermo.',
'Informazioni e diritti: sul telefono la data dell\'aggiornamento non esce più dal riquadro.',
'Sul telefono: «Offri un caffè all\'autore», in fondo al menu e nelle Informazioni, per chi vuole sostenere il progetto.',
'Coinvolti: targa, marca e modello, conducente e tipo scritti prima nelle proprietà del veicolo disegnato compilano da soli i campi vuoti della sua scheda.',
'Legenda del pannello: dice il modello e la targa del veicolo («A — Fiat Panda (AB123CD)»), non più solo «Autovettura».',
'Freccia di marcia anche sui veicoli presi dalla tavolozza; nello schizzo, Altro, «Frecce: sì / no» le toglie o le rimette a tutti i veicoli.',
'Proprietà: le spiegazioni sotto i campi sono nascoste; il tasto «ℹ Spiegazioni» in alto le mostra.',
'Nome della via scritto sull\'asfalto, lungo la strada, in un punto non coperto da veicoli o da altre strade. Edifici con tratteggio e doppio contorno, riconoscibili anche in bianco e nero.',
'Schizzo: un pezzo di strada curvo innestato su un\'altra strada non cancella più un tratto del bordo opposto.',
'Coinvolti: i veicoli sono uno per lettera del disegno (le posizioni della dinamica A′, A″ non contano come altri veicoli). Una scheda vuota di un veicolo che sul disegno non c\'è più si toglie da sola; se ha dei dati resta, con l\'avviso «non c\'è un veicolo … sul disegno». Nella scheda si può cambiare la lettera: le foto dei documenti la seguono.',
'Foto dei documenti: oltre a scattarla si può prendere dalla galleria del telefono (anche una scansione); il testo si legge lo stesso.',
'Barra più chiara. Sul telefono, nell\'ordine del lavoro: Menu, Salva, Schizzo, Coinvolti, Misure, Foto (fascicolo fotografico con le foto guidate), Atti. «Coinvolti» apre in ogni momento le schede di veicoli e persone, per scrivere i dati o fotografare i documenti, anche senza procedura guidata. «Atti» raccoglie verbale di rilievi, scambio dati tra le parti, fascicolo, planimetria e controllo. Sul PC: Coinvolti nel gruppo Rilievo e menu «Atti» con anche lo scambio dati.',
'Triangola (sul telefono) e il segnaposto «punto di ripresa di una foto» sul disegno ora stanno nel menu Altro.',
'Atto di scambio dati: si può inviare per e-mail alle parti (conducenti, pedoni e proprietari che non guidavano), un messaggio breve per ciascuno con l\'atto in PDF allegato, dalla tua app di posta. Nel PDF la chiusura indica la trasmissione per posta elettronica (indirizzo, data e ora) al posto della firma per ricevuta. Nelle schede c\'è il campo E-mail. Nell\'atto e nell\'e-mail c\'è anche se ci sono persone ferite (dall\'esito indicato nelle schede; se manca, la voce si completa a penna).',
'Verifiche sulle banche dati (scheda del veicolo): Copertura RCA e Revisione sul Portale dell\'Automobilista, Rubato o smarrito sul sito del Ministero dell\'Interno. Nell\'app Android il sito si apre dentro RILSIN con tipo di veicolo e targa già scritti: si scrive solo il codice di controllo e il risultato si legge da solo. Compagnia e scadenza si inseriscono con un tocco; l\'esito resta nella scheda con data e ora.',
'Foto dei documenti (patente, carta di circolazione, carta d\'identità, assicurazione): restano nella scheda del coinvolto e non vanno più nel fascicolo fotografico. Quelle già nel fascicolo delle tavole precedenti passano da sole nelle schede.',
'Lettura dei documenti (app Android): dopo la foto di patente, carta di circolazione, carta d\'identità o documento assicurativo il telefono legge il testo, senza internet, e propone i dati; si sceglie quali inserire. Codice fiscale e zona a lettura ottica controllati con le cifre di controllo; i campi letti hanno il bordo giallo finché non li tocchi.',
'Procedura guidata (menu iniziale e «Inizia il disegno»): 1 dati dei coinvolti, 2 disegno, 3 misure, 4 foto, 5 atti; in basso «Procedura · n di 5» riapre i passi. «Inizia il disegno» rifatto, più ordinato.',
'Coinvolti: per ogni veicolo targa, conducente, patente, proprietario, assicurazione e passeggeri; pedoni e testimoni. Dal codice fiscale (controllato) data e luogo di nascita e sesso. Targa, marca e conducente passano da soli al veicolo disegnato con la stessa lettera.',
'Atto di scambio dati: una copia per ogni conducente e pedone, con i dati di tutti i veicoli e le voci scelte.',
'Pieno sole (Altro, Vista; sul PC menu Vista): bianco e nero ad alto contrasto, scritte in grassetto e pulsanti più marcati, per leggere lo schermo all\'aperto. La tavola non cambia; l\'app ricorda la scelta.',
'Telefono: il tasto Indietro di Android chiude una cosa alla volta (finestra, menu, misure o foto guidate, schizzo, selezione) e riporta al menu; dalla pagina iniziale chiede se uscire. Lo schermo resta acceso durante schizzo, misure guidate e foto guidate. Un colpetto di vibrazione conferma oggetto riconosciuto, misura registrata (tre se la misura non torna) e foto arrivata.',
'Versione 2.0: schizzo che capisce la scena, foto guidate, verbale e planimetria in stile ufficiale.',
'Schizzo: «Fine» chiede che cosa fare (passa alle misure, foto guidate, modifica il disegno, porta sul PC); «Passa alle misure» non sta più fra le penne. Con la penna «Modifica» si spostano, girano e sistemano gli oggetti senza uscire dallo schizzo.',
'Schizzo: «Altro» si apre e si richiude; ogni veicolo ha subito la sua freccia di marcia, che gira e si sposta con lui (Gira se è al contrario; si toglie dalle proprietà); il pedone ha il suo punto P per le misure.',
'Foto guidate: in alto quante foto sono fatte e quante mancano. Nel benvenuto e nel menu il nome dell\'autore non si spezza più.',
'Foto guidate (Fascicolo fotografico, o da «Passa alle misure» nello schizzo): una foto alla volta, dal generale al particolare, costruite su ciò che c\'è sulla tavola. Per ogni foto dice che cosa inquadrare, da dove (sulla piantina) e prepara la didascalia.',
'Nelle foto guidate anche interno del veicolo, chilometri, marcia inserita, sistemi di ritenuta e airbag, casco per le moto, cadavere se c\'è. Dall\'app Android si scatta con la fotocamera del telefono: l\'originale resta nel telefono, cartella RILSIN, la copia va nel fascicolo.',
'Schizzo: niente più lineette che restano sulla tavola. Un tratto interrotto dal sistema sparisce; un tratto corto e incerto si vede solo tratteggiato finché non scegli; toccando un oggetto (anche strada, frenata, freccia, tratto libero) lo puoi eliminare.',
'Schizzo: strade sovrapposte più pulite. Due strade che si incontrano alle estremità diventano una sola con l\'angolo raccordato, un pezzo che riparte sopra la fine di un altro lo prosegue, le punte fino a 12 m oltre un incrocio si tagliano.',
'Telefono: barre e pulsanti non si tagliano più con il carattere grande di Android né con la barra del browser; la scala della vista non copre più le penne e «Inizia il disegno».',
'Schizzo: il veicolo resta dove e come lo tracci, anche di traverso o fuori strada; si allinea alla corsia solo se è quasi parallelo. Un rettangolo fuori strada non viene più preso per un edificio se è allungato e non enorme.',
'Schizzo: collisione. Un veicolo tracciato a contatto con un altro viene accostato fino a toccarlo e l\'app propone «Metti il punto d\'urto»; la X dell\'urto si riconosce anche grande e sopra i veicoli, e il simbolo è più visibile.',
'«Inizia il disegno» non copre più la tavola: è una striscia in alto, sparisce appena prendi uno strumento e si chiude con la ✕; fra le scelte anche Schizzo. Nello schizzo anche il riquadro sotto la tavola si chiude con la ✕.',
'Schizzo nuovo: il tratto a mano non si copia, si interpreta. Con la penna Auto le linee diventano strade pulite, anche in curva e senza punte oltre gli incroci; un cerchio su un incrocio diventa una rotatoria; un rettangolo su una strada diventa un veicolo con la sua lettera e i punti numerati per le misure (A1, A2…), allineato alla corsia.',
'Nello schizzo anche: frenata (linea che arriva a un veicolo), direzione di marcia (freccia), punto d\'urto (piccola X), strisce pedonali (zig-zag su una strada), edifici, moto e bici. Sotto la tavola si legge che cosa ha capito l\'app, con Annulla ed «È altro» per correggere con un tocco; le altre penne creano sempre quell\'oggetto.',
'Un tocco nello schizzo chiede che cosa mettere: punto fisso con la lettera scelta da te, nome della via (passa all\'intestazione), urto, pedone o testo; su un veicolo gira, cambia tipo o elimina.',
'«Passa alle misure»: dice che cosa manca e che cosa va misurato, poi apre le Misure guidate oppure porta la tavola sul PC per aggiungere il resto.',
'App Android: lo screenshot di Google Maps arriva senza passare dalla galleria. Si tocca Condividi sullo screenshot, si sceglie RILSIN e l\'immagine va sulla tavola, pronta per calibrare la scala.',
'Verbale di rilievi: nella formula d\'apertura l\'anno e il giorno sono scritti in cifre («L\'anno 2026, addì 4 del mese di novembre»).',
'Timbro del Comando a tre righe (per esempio Legione, Compagnia, Stazione) nel verbale, nella planimetria, nel fascicolo fotografico e negli altri documenti; le tavole già fatte restano a due righe finché non si compila la riga nuova.',
'Intestazione più chiara: «Via o luogo del sinistro» e «Comune» sono due campi distinti. Se il comune viene scritto anche nella via, il verbale lo riporta comunque una volta sola; la frase si adatta da sola («in Via Roma…», «sulla SS 36…», «in località Ponte Vecchio…», sempre seguita da «del comune di…»).',
'Il comune compare anche nella planimetria e nel fascicolo completo e viene salvato nei luoghi.',
'Verbale di rilievi più compatto: una sola tabella per tutti i veicoli, con una riga di titolo per ciascuno (marca, targa, conducente, danni) e sotto i suoi punti, che restano sullo stesso foglio; righe e spazi ridotti, meno fogli.',
'Corretto: i punti di un veicolo chiamato F non compaiono più anche fra le tracce di frenata; con un solo foglio il verbale scrive «n. 1 foglio».',
'Verbale di rilievi: il numero dei fogli («Il presente verbale è composto da n. … fogli») si conta da solo prima della stampa, anche nel fascicolo completo; nella versione Word resta da completare.',
'Verbale di rilievi: la formula d\'apertura porta la data e l\'ora in cui si stampa il verbale («… presso il Comando in intestazione, i sottoscritti … danno atto di aver proceduto il giorno … ai rilievi del sinistro avvenuto il …»).',
'Intestazione: nuovi campi «Inizio dei rilievi» e «Fine dei rilievi» (con il pulsante «Adesso» per scriverli sul posto), usati nella chiusura del verbale; «Data e ora» diventa «Data e ora del sinistro».',
'Esportazione PNG e SVG uguale alla stampa: lo stesso foglio «Planimetria del campo del sinistro», con legenda, Comando, dati, scala, Nord e firme (PNG a 250 punti per pollice); le miniature dell\'archivio mostrano solo il disegno.',
'L\'atto delle misure diventa VERBALE DI RILIEVI PLANIMETRICI: intestazione come il fascicolo fotografico, apertura di rito («L\'anno…, addì… del mese di…, i sottoscritti…») compilata dai dati della tavola, paragrafi numerati, chiusura con orari dei rilevamenti, fotogrammi e «Fatto, letto e sottoscritto», firme dei verbalizzanti, «foglio 1 di 2» a piè di pagina.',
'La stampa del disegno diventa PLANIMETRIA DEL CAMPO DEL SINISTRO, allegata al verbale: legenda con capisaldi, base, metodo, veicoli ed elementi rilevati; Comando con il logo, dati del rilievo con lo stato (BOZZA o DEFINITIVO), scala, Nord e firme.',
'Salva nelle cartelle di rete: se il file è occupato (antivirus, copia in corso) l\'app riprova da sola e, se non ci riesce, avvisa e propone «Riprova» o «Salva come nuovo file» (prima non salvava senza dire nulla).',
'Dinamica: le posizioni prima della quiete hanno le ruote diritte e il mezzo sulle ruote; i danni compaiono solo dall\'urto.',
'PC: menu del tasto destro sulla tavola. Sul vuoto: inserisci qui caposaldo, punto P, foto, testo o gli ultimi oggetti usati; incolla qui; quota da qui; righello, triangola, vista. Su un oggetto: duplica, copia, ruota, specchia, livello, blocca e i suoi comandi (punti di rilievo, raccordi, nome della via, bracci, triangola da qui, calibra). Con più oggetti: ruota insieme, allinea, raggruppa. Mentre si traccia: fine, togli l\'ultimo punto, annulla.',
'Sulla tavola vuota, fra i modi per iniziare, anche «Foto satellitare da Google Maps». Sul telefono si apre l\'app Google Maps: si fa lo screenshot, si torna in RILSIN, si sceglie dalla galleria e si calibra la scala.',
'Rileva con il GPS più affidabile: usa insieme GPS e rete, mostra la precisione mentre cerca, si ferma entro 20 m (o 60 m dopo 12 secondi), non usa mai una posizione vecchia; funziona anche con il permesso di posizione approssimativa (con un avviso).',
'«Fine» per tornare a Seleziona dopo schizzo, triangolazione, righello e gli altri strumenti: sul telefono in evidenza nella barra in basso, sul PC in alto sulla tavola.',
'Più oggetti selezionati (anche tutti): riquadro unico con la maniglia tonda per ruotarli insieme di quanti gradi si vuole; nelle proprietà «Ruota tutto di» con qualsiasi valore e i pulsanti da 1°, 15° e 90°.',
'Marciapiede su entrambi i lati, solo a destra o solo a sinistra, con larghezze anche diverse (strade dritte e curve a raggio misurato); il raccordo d\'angolo lo segue.',
'Nome della via anche sulle strade dritte, sulle strade curve e sulle curve a raggio misurato: scritto accanto alla strada e nella località dell\'intestazione.',
'Misure guidate un caposaldo alla volta: dal primo punto fisso tutte le distanze di tutti i veicoli, poi si passa al caposaldo seguente (con un avviso).',
'Telefono: barra in alto su una riga con i comandi del campo (Menu, Salva, Misure, Triangola, Foto, Schizzo, Fascicolo) tutti visibili; «Ripeti» nella barra in basso; menu «Altro» a riquadri (Documenti, Tavola con la scala, Rilievo, Vista, Applicazione); anche in orizzontale la grafica è quella del telefono.',
'Telefono: le finestre «Dati e misure» e «Ricostruzione» non escono più dallo schermo; compare il pulsante «Converti» degli schizzi.',
'Logo ed emblema presenti anche nelle esportazioni PNG e Word dall\'app Android e dall\'app aperta come file.',
'Sicurezza: le tavole e i luoghi aperti da file vengono ripuliti (nessun codice può entrare nella pagina) e l\'app si collega solo al Geoportale; app Android senza backup automatico sul cloud e senza permesso della fotocamera.',
'Incroci come un oggetto solo: si spostano e ruotano interi, i bracci si regolano trascinando i numeri; regolazione in un clic (STOP, dare precedenza, semaforo) con linee, cartelli e strisce secondo il Regolamento CdS (art. 138 e 144).',
'Nuovi incroci: su 4 corsie, con svolte a destra con isola, ad angolo, passo carrabile, passaggio a livello, semaforico e con STOP pronti; corsie di svolta; nome della via sui bracci.',
'Segnali, linee e strisce degli incroci si modificano uno per uno (clic sul segnale); «Ripristina segnali e strisce» torna a quelli automatici.',
'Rotatorie complete: ingressi raccordati all\'anello, isole a goccia, triangolari o zebrate, strisce pedonali sui bracci, bypass; modelli a 3 e 5 bracci, a doppia corsia, mini-rotatoria.',
'Curve a raggio misurato: raggio da corda e freccia rilevate, scritto sul disegno e nell\'atto; sezione completa con corsie, banchine, marciapiedi e guard-rail.',
'App Android: il pulsante «Stampa / Salva PDF» di atto, fascicolo e planimetria apre la stampa del telefono (anche «Salva come PDF»).',
'Corretto: selezionando una zebrata curva ora compaiono il riquadro e i punti per modificarla.',
'App Android: chi ha una versione precedente alla build 184 deve prima esportare o condividere le tavole del telefono, poi disinstallare la vecchia RILSIN e installare la nuova.'] }
];
RS.AUTORE = 'MANZONI Alessandro';
RS.ANNO = 2026;
RS.COPYRIGHT = '© ' + RS.ANNO + ' ' + RS.AUTORE;
RS.PAYPAL = 'https://paypal.me/manzoniale';
RS.EMAIL_SEGNALAZIONI = 'rilsin.app@gmail.com';
RS.caffe = {
visibile() {
const tel = !!window.RilsinAndroid || (window.matchMedia && matchMedia('(max-width: 820px), (max-height: 500px)').matches && matchMedia('(pointer: coarse)').matches);
return !!RS.PAYPAL && /^https:\/\/(www\.)?(paypal\.me|paypal\.com)\//.test(RS.PAYPAL) && tel;
},
apri() {
if (!this.visibile()) return;
if (window.RilsinAndroid && RilsinAndroid.apriSostegno) RilsinAndroid.apriSostegno(RS.PAYPAL);
else window.open(RS.PAYPAL, '_blank', 'noopener');
}
};
function boot() {
try { if (localStorage.getItem('scenasinistro:tema') === 'light') document.body.classList.add('light'); } catch (e) {}
try { if (localStorage.getItem('rilsin:aiuti') === '1') { document.body.classList.add('aiuti'); document.querySelectorAll('[data-act="aiuti"]').forEach(b => b.classList.add('on')); } } catch (e) {}
try { if (localStorage.getItem('scenasinistro:notte') === '1') { document.body.classList.add('notte'); document.querySelectorAll('[data-act="notte"]').forEach(b => b.classList.add('on')); } } catch (e) {}
try { if (localStorage.getItem('scenasinistro:sole') === '1') { document.body.classList.add('sole'); document.querySelectorAll('[data-act="sole"]').forEach(b => b.classList.add('on')); } } catch (e) {}
try { const t = localStorage.getItem('scenasinistro:testo'); if (t === 'ui-sm' || t === 'ui-lg') document.body.classList.add(t); } catch (e) {}
RS.scene.init();
RS.tools.init();
RS.ui.init();
RS.rulers.init();
RS.layers.init();
RS.home.init();
RS.fascicolo.init();
RS.menuContesto.init();
try {
if ('launchQueue' in window) window.launchQueue.setConsumer(p => {
if (p && p.files && p.files.length) setTimeout(() => RS.ui.apriFileDaWindows(p.files[0]), 300);
});
} catch (e) {}
RS.storage.leggiPostazione();
window.addEventListener('keydown', e => {
const tag = e.target.tagName;
if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
if (RS.tools.tavolaCoperta() && !((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's')) return;
if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? RS.scene.redo() : RS.scene.undo(); }
else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); RS.scene.redo(); }
else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); RS.ui.action(e.shiftKey ? 'salva-come' : 'salva', null); }
else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
e.preventDefault();
const b = document.querySelector('[data-b="dup"]'); if (b) b.click();
}
else if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'c' || e.key.toLowerCase() === 'x') && RS.scene.selection.length) {
e.preventDefault();
RS.tools._clip = RS.scene.selection.map(id => JSON.parse(JSON.stringify(RS.scene.get(id))));
if (e.key.toLowerCase() === 'x') RS.scene.remove(RS.scene.selection);
RS.ui.toast((e.key.toLowerCase()==='x'?'Tagliati ':'Copiati ') + RS.tools._clip.length + ' oggetti');
}
else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && RS.tools._clip && RS.tools._clip.length) {
e.preventDefault();
const n = RS.tools.copiaOggetti(RS.tools._clip, 1, 1).length;
RS.ui.toast('Incollati ' + n + (n === 1 ? ' oggetto' : ' oggetti'));
}
else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
e.preventDefault();
RS.scene.select(RS.scene.elements.filter(x => !(x.locked && x.type === 'image') && !x.inc).map(x => x.id));
}
});
const zoomLibero = ev => !!(ev.target && ev.target.closest && ev.target.closest('.pv-grande, .cv-foto'));
['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, ev => { if (!zoomLibero(ev)) ev.preventDefault(); }, { passive: false }));
document.addEventListener('touchmove', ev => { if (ev.touches && ev.touches.length > 1 && !zoomLibero(ev)) ev.preventDefault(); }, { passive: false });
const touch = (() => { try { return matchMedia('(pointer: coarse)').matches || !!RS.ios; } catch (e) { return !!RS.ios; } })();
if (touch) {
document.addEventListener('focusin', ev => {
const t = ev.target;
if (!t || t.tagName !== 'INPUT' || t.type !== 'number') return;
const v = t.value;
try { t.type = 'text'; } catch (e) { return; }
t.setAttribute('inputmode', 'decimal'); t.setAttribute('autocomplete', 'off');
t.dataset.numero = '1'; t.value = v;
}, true);
const virgola = ev => {
const t = ev.target;
if (!t || t.tagName !== 'INPUT' || !t.dataset || t.dataset.numero !== '1') return;
if (t.value.indexOf(',') < 0) return;
const pos = t.selectionStart;
t.value = t.value.replace(/,/g, '.');
try { t.setSelectionRange(pos, pos); } catch (e) {}
};
document.addEventListener('input', virgola, true);
document.addEventListener('change', virgola, true);
}
const scrive = n => !!n && (n.tagName === 'TEXTAREA' || n.isContentEditable ||
(n.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset|range|color|file|image)$/i.test(n.type || '')));
const tocco = () => window.matchMedia && matchMedia('(pointer: coarse)').matches;
document.addEventListener('focusin', ev => { if (scrive(ev.target) && tocco()) document.body.classList.add('tastiera'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!scrive(document.activeElement)) document.body.classList.remove('tastiera'); }, 80));
let altezzaPiena = window.innerHeight;
window.addEventListener('orientationchange', () => { altezzaPiena = 0; });
window.addEventListener('resize', () => {
const h = window.innerHeight;
if (!scrive(document.activeElement)) { altezzaPiena = Math.max(altezzaPiena, h); return; }
if (h > altezzaPiena * 0.85) { document.body.classList.remove('tastiera'); altezzaPiena = Math.max(altezzaPiena, h); }
else if (tocco() && h < altezzaPiena * 0.75) document.body.classList.add('tastiera');
});
const salvaSubito = () => { try { if (RS.ui._ready) RS.storage.autosaveNow(); } catch (e) {} };
document.addEventListener('visibilitychange', () => { if (document.hidden) salvaSubito(); });
window.addEventListener('pagehide', salvaSubito);
window.addEventListener('blur', salvaSubito);
document.addEventListener('freeze', salvaSubito);
RS.ui._dirty = false;
RS.scene.on('change', () => { if (RS.ui._ready) { RS.ui._dirty = true; document.title = '● RILSIN — rilievo sinistri'; } });
window.addEventListener('beforeunload', ev => {
if (RS.ui._dirty) { ev.preventDefault(); ev.returnValue = ''; return ''; }
});
RS.scene.fit();
try { RS.storage.togliDati().catch(() => {}); } catch (e) {}
RS.ui._ready = true; RS.ui.markClean();
RS.home.start();
if (RS.storage.statoMemoria().guasto) setTimeout(() => RS.ui.toast('Le tavole salvate non sono raggiungibili in questo momento: chiudi e riapri RILSIN. Non sono state cancellate.', 12000), 5000);
setTimeout(() => { try { RS.ui.avvisoDatiPersonali(); } catch (e) {} }, 2500);
const controlloDati = () => {
let ult = 0; try { ult = new Date(localStorage.getItem('rilsin:privacyControllo') || 0).getTime() || 0; } catch (e) {}
if (Date.now() - ult > 6 * 3600000) RS.storage.togliDati().then(() => { try { RS.ui.avvisoDatiPersonali(); } catch (e) {} }).catch(() => {});
};
setInterval(controlloDati, 3600000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) controlloDati(); });
let at; RS.scene.on('change', () => {
clearTimeout(at); at = setTimeout(() => { RS.storage.autosave(); RS.storage.pushVersion(); }, 1200);
});
const sitoWeb = location.protocol === 'https:' && !window.RilsinAndroid;
if ('serviceWorker' in navigator && sitoWeb) {
navigator.serviceWorker.register('sw.js').then(reg => {
const proponi = () => {
if (!reg.waiting || !navigator.serviceWorker.controller || RS._aggiornaProposto) return;
RS._aggiornaProposto = true;
RS.ui.scelta({ titolo: 'Nuova versione di RILSIN', testo: 'È pronto un aggiornamento dell\'app. Le tavole salvate restano.',
opzioni: [{ k: 'ok', t: 'Aggiorna ora', primario: true }] }).then(k => {
if (k !== 'ok') { RS._aggiornaProposto = false; return; }
RS.ui.confermaSostituzione('aggiornare RILSIN').then(ok => { if (ok && reg.waiting) reg.waiting.postMessage('aggiorna'); });
});
};
proponi();
RS._reg = reg; RS._proponiAggiornamento = proponi;
reg.addEventListener('updatefound', () => {
const n = reg.installing; if (!n) return;
if (navigator.serviceWorker.controller) RS.ui.toast('⬇ Scarico l\'aggiornamento di RILSIN… lascia l\'app aperta un momento', 6000);
n.addEventListener('statechange', () => {
if (n.state === 'installed') proponi();
else if (n.state === 'redundant' && navigator.serviceWorker.controller && !reg.waiting) RS.ui.toast('Aggiornamento non riuscito (rete o spazio): riprovo alla prossima apertura', 6000);
});
});
setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
}).catch(() => {});
let ricaricata = false; const giaControllata = !!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange', () => { if (ricaricata || !giaControllata) return; ricaricata = true; RS.ui._dirty = false; location.reload(); });
}
if (sitoWeb && navigator.storage && navigator.storage.persist && navigator.storage.persisted) {
navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => {});
}
if (!sitoWeb && 'serviceWorker' in navigator) {
navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});
if (window.caches && caches.keys) { caches.keys().then(ks => ks.forEach(k => caches.delete(k))).catch(() => {}); }
}
let loghiJs = null;
const daFile = prop => {
if (!loghiJs) loghiJs = new Promise(ok => {
const s = document.createElement('script'); s.src = 'js/loghi.js';
s.onload = s.onerror = ok; document.head.appendChild(s);
});
loghiJs.then(() => { const d = RS.loghiDati && RS.loghiDati[prop]; if (d) consegna(prop, d); });
};
const consegna = (prop, d) => { if (RS.loghi) RS.loghi.predefinito(prop, d); else if (!RS[prop]) RS[prop] = d; };
const preloadImg = (file, prop) => fetch(file).then(r => r.ok ? r.blob() : null).then(b => {
if (!b) { daFile(prop); return; } const fr = new FileReader();
fr.onload = () => consegna(prop, fr.result); fr.readAsDataURL(b);
}).catch(() => daFile(prop));
preloadImg('logocc.png', 'logoCC');
preloadImg('emblema.png', 'emblema');
}
const avvia = () => RS.storage.avviaMemoria().catch(() => {}).then(boot);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
else avvia();
})(window.RS = window.RS || {});
