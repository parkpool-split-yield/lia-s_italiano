/* ===== A2: neue Grammatikthemen (Teil 2) ===== */
NEW.push({id:'a2-prep2',t:'Präpositionen vertieft',s:'da, di, per, su im Detail – Zeitangaben – Ortsangaben',
r:`<h3>da – viele Bedeutungen</h3>${tb('Bedeutung|Beispiel','Herkunft, Ausgangspunkt|Vengo <b>da</b> Milano. Esco <b>dall\'</b>ufficio.','seit|Studio italiano <b>da</b> due anni.','zu / bei Personen|Vado <b>dal</b> medico. Ceniamo <b>da</b> Anna.','Zweck|occhiali <b>da</b> sole, vestito <b>da</b> sera, scarpe <b>da</b> ginnastica','Merkmal|la ragazza <b>dai</b> capelli rossi','etwas zu tun|qualcosa <b>da</b> bere, molto <b>da</b> fare','als (Lebensphase)|<b>Da</b> bambino abitavo in campagna.')}
<h3>di, per, su</h3>${tb('Präposition|Bedeutung|Beispiel','di|Besitz · Material · Herkunft · Thema · Tageszeit|il libro di Marco · di legno, di lana · sono di Milano · parlare di · di mattina, d\'estate','per|Zweck · Dauer · Ziel · Grund · durch|per te · per tre anni · il treno per Roma · passo per Milano','su|auf · über (Thema) · ungefähr|sul tavolo · un libro sulla storia · sui 30 anni')}
<p><b>sono di</b> Milano (Herkunft, Heimat) ≠ <b>vengo da</b> Milano (komme gerade von dort).</p>
<h3>Zeitangaben im Vergleich</h3>${tb('Wort|Bedeutung|Beispiel','fa|vor|due anni fa','da|seit|da due anni','per|während, lang|per tre anni','tra / fra|in (Zukunft)|tra due giorni','entro|bis spätestens|entro venerdì','fino a|bis|fino alle sei','dalle … alle|von … bis|dalle nove alle cinque','verso|gegen|verso le otto')}
<h3>Ortsangaben</h3><p>davanti a (vor) · dietro (a) (hinter) · accanto a (neben) · vicino a (nahe bei) · lontano da (weit von) · di fronte a (gegenüber) · sopra / sotto (über / unter) · dentro / fuori (drinnen / draussen) · in fondo a (am Ende von) · a destra / a sinistra di · all\'angolo (an der Ecke) · in mezzo a (mitten in) · intorno a (um … herum) · lungo (entlang) · attraverso (durch)</p>
${ach('<ul><li><b>Verkehrsmittel:</b> in macchina, in treno, in bici, in aereo – aber <b>a piedi</b>, a cavallo. Ein bestimmter Zug: <b>con il</b> treno delle otto.</li><li><b>fra / tra</b> bedeuten dasselbe – man wählt nach Wohlklang: <i>fra tre</i> (nicht «tra tre»), <i>tra fratelli</i>.</li><li>Weitere: senza, contro, verso, <b>secondo</b> (secondo me = meiner Meinung nach).</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Präpositionen sind kleine Wörter mit grosser Wirkung: Sie bestimmen, ob du <i>seit</i> zwei Jahren oder <i>vor</i> zwei Jahren etwas tust. Die Zeitangaben-Tabelle ist besonders wichtig – hier machen auch Fortgeschrittene oft Fehler.</p>${tip('fa steht immer <b>nach</b> der Zeitangabe (due anni fa), alle anderen davor (da due anni, tra due anni).')}`,
x:`Abito a Firenze da cinque anni. | Ich wohne seit fünf Jahren in Florenz.
Sono arrivata cinque anni fa. | Ich bin vor fünf Jahren angekommen.
Il treno parte tra dieci minuti. | Der Zug fährt in zehn Minuten.
Devo finire entro venerdì. | Ich muss bis spätestens Freitag fertig sein.
Ho comprato degli occhiali da sole. | Ich habe eine Sonnenbrille gekauft.
La farmacia è di fronte alla banca. | Die Apotheke ist gegenüber der Bank.`,
e:`f|Ho comprato gli occhiali ___ sole.|da
f|È una borsa ___ pelle. (aus Leder)|di
f|Studio italiano ___ due anni. (seit)|da
f|Sono arrivato due ore ___. (vor)|fa
f|Ho vissuto a Roma ___ tre anni. (drei Jahre lang)|per
f|Il treno parte ___ dieci minuti. (in)|tra/fra
f|Devi finire ___ venerdì. (bis spätestens)|entro
f|Lavoro ___ alle sei. (bis)|fino
f|La farmacia è di ___ alla banca. (gegenüber)|fronte
f|Il gatto è ___ il tavolo. (unter)|sotto
f|La ragazza ___ capelli rossi è mia cugina.|dai
f|___ bambino giocavo sempre fuori. (als)|da
f|Ho tanto ___ fare oggi.|da
f|___ me, è una buona idea. (meiner Meinung nach)|secondo
m|Du bist gerade aus Mailand angereist: «Ich komme aus Mailand.»|Sono di Milano.;*Vengo da Milano.|venire da = Ausgangspunkt, essere di = Heimat.
m|«in drei Tagen» – was klingt besser?|tra tre giorni;*fra tre giorni|fra und tra bedeuten dasselbe – Wohlklang: fra tre.
x|Vado al lavoro in piedi.|Vado al lavoro a piedi.|zu Fuss = a piedi.
p|Ordne die Zeitangaben zu|fa=vor;da=seit;per=während (Dauer);tra=in (Zukunft);entro=bis spätestens
g|Ergänze|Abito a Firenze [da] cinque anni. Sono arrivata qui cinque anni [fa]. Il mio appartamento è [vicino] al Duomo, [di] fronte a un bar.
d|Il museo è aperto dalle nove alle sette.|Das Museum ist von neun bis sieben geöffnet.`});

NEW.push({id:'a2-vinf',t:'Verben mit Infinitiv',s:'cominciare a, finire di, volere + Infinitiv – per, prima di, senza',
r:`<h3>Welche Präposition vor dem Infinitiv?</h3>${tb('Muster|Verben|Beispiel','Verb + <b>a</b> + Infinitiv|cominciare, imparare, riuscire (schaffen), aiutare, provare, continuare, insegnare, abituarsi, andare / venire|Ho cominciato <b>a</b> studiare. Vado <b>a</b> mangiare.','Verb + <b>di</b> + Infinitiv|finire, decidere, cercare (versuchen), smettere, sperare, pensare (vorhaben), dimenticare, ricordarsi, credere, dire, chiedere, permettere · avere voglia / bisogno / paura / tempo di · non vedere l\'ora di|Ho deciso <b>di</b> partire. Ho voglia <b>di</b> un gelato.','Verb + Infinitiv (ohne Präposition)|volere, potere, dovere, sapere, preferire, desiderare, piacere, amare, bisogna|Voglio partire. Preferisco restare.')}
<h3>Infinitivkonstruktionen</h3>${tb('Konstruktion|Bedeutung|Beispiel','per + Infinitiv|um … zu|Studio <b>per</b> trovare lavoro.','prima di + Infinitiv|bevor|Lavati le mani <b>prima di</b> mangiare.','senza + Infinitiv|ohne … zu|È uscito <b>senza</b> salutare.','invece di + Infinitiv|statt … zu|<b>Invece di</b> lavorare, dorme.','dopo + aver/essere + Partizip|nachdem|<b>Dopo aver</b> mangiato, esco. <b>Dopo essere</b> arrivata, ho chiamato.')}
${ach('<ul><li><b>fare + Infinitiv</b> (A2+) = lassen: <i>Fammi vedere!</i> (Lass mich sehen!) · <i>Ho fatto riparare la macchina.</i> (Ich habe das Auto reparieren lassen.)</li><li><b>non vedere l\'ora di</b> = es kaum erwarten können: <i>Non vedo l\'ora di vederti!</i></li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Fast in jedem längeren Satz: Pläne (<i>ho deciso di …</i>), Versuche (<i>cerco di …</i>), Anfänge (<i>comincio a …</i>), Gründe (<i>per …</i>). Die Präposition ist fest mit dem Verb verbunden – lerne sie immer mit: nicht «decidere», sondern «decidere di».</p>${tip('Grobe Hilfe: Verben des Anfangens, Lernens und Bewegens → a. Verben des Aufhörens, Denkens, Sagens und Hoffens → di. Modalverben → ohne.')}`,
x:`Ho cominciato a studiare l'italiano. | Ich habe angefangen, Italienisch zu lernen.
Ho deciso di partire domani. | Ich habe beschlossen, morgen abzureisen.
Non riesco a dormire. | Ich kann nicht schlafen (schaffe es nicht).
Non vedo l'ora di vederti! | Ich kann es kaum erwarten, dich zu sehen!
Studio per trovare un lavoro migliore. | Ich lerne, um eine bessere Stelle zu finden.
Dopo aver mangiato, faccio una passeggiata. | Nachdem ich gegessen habe, gehe ich spazieren.`,
e:`f|Ho cominciato ___ studiare l'italiano.|a
f|Ho deciso ___ partire.|di
f|Non riesco ___ dormire.|a
f|Ho smesso ___ fumare.|di
f|Spero ___ vederti presto.|di
f|Mi aiuti ___ portare la valigia?|a
f|Non vedo l'ora ___ andare in vacanza.|di
f|Ho bisogno ___ dormire.|di
f|Vado ___ mangiare.|a
f|Studio ___ trovare un lavoro migliore. (um zu)|per
f|Lavati le mani prima ___ mangiare.|di
f|È uscito ___ salutare. (ohne zu)|senza
f|Dopo ___ mangiato, faccio una passeggiata.|aver/avere
m|«Ich versuche, früher aufzustehen.»|Cerco a alzarmi presto.;*Cerco di alzarmi presto.;Cerco alzarmi presto.
m|«Ich will mitkommen.»|Voglio di venire.;*Voglio venire.;Voglio a venire.|Modalverben ohne Präposition.
x|Ho dimenticato a chiudere la porta.|Ho dimenticato di chiudere la porta.|dimenticare di.
p|Ordne die Bedeutung zu|per=um zu;prima di=bevor;senza=ohne zu;invece di=statt zu;dopo aver=nachdem
u|Verbinde mit «per» (um zu)|Studio. Voglio trovare lavoro.|studio per trovare lavoro
d|Ho deciso di imparare l'italiano.|Ich habe beschlossen, Italienisch zu lernen.`});

NEW.push({id:'a2-si',t:'«man»: si impersonale & bisogna',s:'si mangia bene, si vendono case, ci si alza, bisogna …',
r:`<h3>si impersonale = «man»</h3><p><b>si</b> + Verb in der 3. Person Singular: <i>In Italia <b>si mangia</b> bene. Qui <b>si parla</b> inglese.</i></p>
<h3>si passivante: das Verb richtet sich nach dem Nomen</h3>${tb('Nomen|Verb|Beispiel','Singular|Singular|Si vend<b>e</b> la casa.','Plural|Plural|Si vend<b>ono</b> case. Si affitt<b>ano</b> camere.')}
<h3>Besonderheiten</h3><ul><li>Bei <b>reflexiven</b> Verben: <b>ci si</b> (weil «si si» nicht geht): <i>In campagna ci si alza presto.</i></li><li>Ein Adjektiv danach steht im <b>Plural</b>: <i>Quando si è giovani, si è felic<b>i</b>.</i></li><li>Im Passato prossimo mit <b>essere</b>: <i>Si è mangiato bene.</i></li></ul>
<h3>Weitere unpersönliche Ausdrücke</h3>${tb('Ausdruck|Beispiel','bisogna + Infinitiv (man muss)|Bisogna prenotare.','è necessario / importante / meglio + Infinitiv|È importante dormire.','è difficile / facile / bello + Infinitiv|È bello viaggiare. È difficile imparare il cinese.')}`,
w:`<h3>Wann brauchst du das?</h3><p>Für allgemeine Aussagen, Regeln und Gewohnheiten: <i>In Italia si cena tardi. Qui non si fuma. Come si dice …?</i> Und auf Schildern: <i>Si affitta</i> (zu vermieten), <i>Si vende</i> (zu verkaufen).</p>${tip('Bei «si» mit einem Nomen: Schau auf das Nomen. Eine Sache → Singular, mehrere → Plural.')}`,
x:`In Italia si mangia molto bene. | In Italien isst man sehr gut.
Qui si parla inglese. | Hier spricht man Englisch.
Si vendono case al mare. | Häuser am Meer zu verkaufen.
In campagna ci si alza presto. | Auf dem Land steht man früh auf.
Bisogna prenotare il tavolo. | Man muss den Tisch reservieren.
È bello viaggiare. | Reisen ist schön.`,
e:`f|In Italia si ___ (mangiare) bene.|mangia
f|Qui si ___ (parlare) inglese.|parla
f|Si ___ (vendere) case al mare.|vendono
f|Si ___ (affittare) appartamento.|affitta
f|In campagna ___ si alza presto.|ci
f|Quando si è giovani, si è ___ (felice).|felici
f|___ prenotare il tavolo. (man muss)|bisogna
f|È ___ dormire bene. (wichtig)|importante
f|Come si ___ «Löffel» in italiano? (sagt)|dice
m|«Hier verkauft man Bücher.»|Qui si vende libri.;*Qui si vendono libri.|Plural-Nomen → Plural-Verb.
m|«Man steht früh auf» (alzarsi)|Si si alza presto.;*Ci si alza presto.;Si alza presto noi.|Reflexiv → ci si.
x|In questo ristorante si mangiano bene.|In questo ristorante si mangia bene.|Ohne Nomen → Singular.
u|Forme mit «si» um|In Italia la gente beve molto caffè.|in italia si beve molto caffè
p|Ordne zu|si mangia=man isst;si vendono=werden verkauft;bisogna=man muss;ci si alza=man steht auf;si dice=man sagt
d|In Toscana si mangia molto bene.|In der Toskana isst man sehr gut.`});

NEW.push({id:'a2-conn',t:'Konjunktionen & Satzbau',s:'perché, siccome, quindi, anche se, appena – se + Presente – Herausstellung',
r:`<h3>Satzteile verbinden</h3>${tb('Typ|Wörter','beiordnend|e (vor e-: <b>ed</b>), ma, però, o / oppure, quindi, allora, invece, infatti, cioè, comunque, insomma, anzi','unterordnend|<b>perché</b> (weil / warum), <b>siccome</b> (da – am Satzanfang), quando, mentre, se, <b>anche se</b> (auch wenn), che, dopo che, <b>appena</b> (sobald), finché (A2+)','paarig|sia … sia / che (sowohl … als auch), né … né (weder … noch), non solo … ma anche, o … o (entweder … oder)','erzählen|prima, poi, dopo, a un certo punto, all\'improvviso, alla fine, infine')}
<h3>Realer Bedingungssatz (Typ 1)</h3><p><b>se + Presente</b>, dann Presente, Futuro oder Imperativ: <i>Se piove, resto a casa. · Se vieni, ti preparo la cena. · Se hai tempo, chiamami!</i></p>
<h3>Typisch gesprochen</h3><ul><li><b>Herausstellung</b>: Das Objekt kommt nach vorn und wird mit einem Pronomen wiederholt: <i>Il caffè <b>lo</b> prendo amaro. · Le mele <b>le</b> compro io.</i></li><li><b>Ausrufe</b>: <i>Che bello! Che peccato! Quanta gente! Come sei gentile!</i></li><li><b>Indirekte Rede</b> (einfach): <i>Dice che è stanco. · Ha detto che viene. · Mi ha chiesto <b>se</b> volevo un caffè.</i></li></ul>
${ach('<ul><li><b>siccome</b> steht immer am Anfang: <i>Siccome piove, resto a casa.</i> – mit perché umgekehrt: <i>Resto a casa perché piove.</i></li><li>Ja/Nein-Fragen haben keine eigene Wortstellung – nur die Stimme geht hoch.</li><li><i>è lui che …</i> (er ist es, der …) betont eine Person (A2+).</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Sobald du mehr als einzelne Sätze sagen willst: begründen (<i>perché, siccome</i>), Folgen nennen (<i>quindi</i>), Gegensätze zeigen (<i>ma, invece, anche se</i>), erzählen (<i>prima, poi, alla fine</i>). Diese kleinen Wörter machen den Unterschied zwischen «Schulitalienisch» und flüssigem Sprechen.</p>`,
x:`Siccome piove, resto a casa. | Da es regnet, bleibe ich zu Hause.
Vengo anche se sono stanca. | Ich komme, auch wenn ich müde bin.
Appena arrivo, ti chiamo. | Sobald ich ankomme, rufe ich dich an.
Parla sia italiano che inglese. | Er spricht sowohl Italienisch als auch Englisch.
Il caffè lo prendo amaro. | Den Kaffee trinke ich ohne Zucker.
Che peccato! | Wie schade!`,
e:`f|___ piove, resto a casa. (Da …)|siccome
f|Resto a casa ___ piove. (weil)|perché
f|Piove, ___ resto a casa. (also)|quindi/allora
f|Vengo ___ sono stanca. (auch wenn)|anche se
f|___ arrivo, ti chiamo. (sobald)|appena
f|Non bevo né vino ___ birra.|né
f|Parla sia italiano ___ inglese.|sia/che
f|Se ___ (piovere), restiamo a casa.|piove
f|Se vieni, ti ___ (preparare) la cena.|preparo/preparerò
f|Il caffè ___ prendo amaro.|lo
f|Che ___! Hai vinto! (wie schön)|bello
f|Marco dice ___ è stanco.|che
f|Mi ha chiesto ___ volevo un caffè. (ob)|se
m|Wo steht «siccome»?|*am Satzanfang;am Satzende;nach dem Verb
x|Io e Elena andiamo al mare.|Io ed Elena andiamo al mare.|Vor e- wird e zu ed.
g|Erzähle|[Prima] siamo andati al museo, [poi] abbiamo mangiato e [alla] fine siamo tornati a casa.
d|Se piove, restiamo a casa.|Wenn es regnet, bleiben wir zu Hause.`});

NEW.push({id:'a2-esp',t:'Feste Ausdrücke & Verwechslungen',s:'fare colazione, ci vuole – sapere/conoscere, andare/venire, scorso/ultimo',
r:`<h3>Ausdrücke mit fare, stare, essere</h3>${tb('Ausdruck|Bedeutung','fa freddo / caldo / bel tempo|es ist kalt / heiss / schön','fare colazione|frühstücken','fare la spesa|einkaufen (Lebensmittel)','fare una passeggiata / due passi|spazieren gehen','fare la doccia|duschen','fare il medico|Arzt sein (Beruf)','fare in tempo|es rechtzeitig schaffen','fare finta|so tun, als ob','stare bene / male|gut / schlecht gehen','stare zitto / attento|still sein / aufpassen','essere d\'accordo|einverstanden sein','essere in ritardo / in anticipo|zu spät / zu früh sein','dare del tu / del Lei|duzen / siezen','volere dire|bedeuten')}
<h3>ci vuole oder ci metto?</h3><p><b>ci vuole / ci vogliono</b> = es braucht (allgemein): <i>Ci vuole un\'ora. Ci vogliono due ore.</i> · <b>metterci</b> = jemand braucht Zeit: <i>Ci metto 20 minuti. Quanto ci metti?</i></p>
<h3>Häufige Verwechslungen</h3>${tb('Paar|Unterschied|Beispiel','sapere / conoscere|wissen, gelernt können / kennen (Personen, Orte)|So nuotare. · Conosco Roma.','potere / sapere / riuscire|dürfen, Möglichkeit / gelernt können / schaffen|Posso entrare? · So guidare. · Non riesco a dormire.','andare / venire|gehen (weg) / kommen (zum Sprecher, mitkommen)|Vengo anch\'io!','portare / prendere|bringen, tragen / nehmen, holen|Porto il vino. · Prendo il treno.','partire / uscire / andare via|abreisen / hinausgehen / weggehen|Parto domani. · Esco stasera.','scorso / ultimo / prossimo|letzte (vergangene) / letzte (einer Reihe) / nächste|la settimana scorsa · l\'ultimo giorno · l\'anno prossimo','c\'è / è|es gibt / ist|C\'è un bar. · Il bar è chiuso.')}`,
w:`<h3>Wann brauchst du das?</h3><p>Diese Ausdrücke kann man nicht wörtlich übersetzen – genau deshalb klingen sie so italienisch. Wer «faccio colazione» statt «mangio la colazione» sagt, klingt sofort natürlicher.</p>${tip('Bei venire denk an Englisch «I\'m coming»: Wenn du zu jemandem hin gehst oder mitgehst, sagst du venire: «Vieni alla festa?» – «Sì, vengo!»')}`,
x:`Domani farà bel tempo. | Morgen wird schönes Wetter sein.
Faccio colazione al bar. | Ich frühstücke in der Bar.
Ci vogliono due ore per arrivare a Firenze. | Bis Florenz braucht man zwei Stunden.
Quanto ci metti a piedi? | Wie lange brauchst du zu Fuss?
Andate al cinema? Vengo anch'io! | Geht ihr ins Kino? Ich komme mit!
La settimana scorsa sono stata a Roma. | Letzte Woche war ich in Rom.`,
e:`f|Domani ___ freddo. (fare, Futuro)|farà
f|Ogni mattina ___ colazione al bar. (io)|faccio
f|Sta' ___! (sei still)|zitto
f|Sono d'___ con te.|accordo
f|Per andare a Roma ___ vogliono tre ore.|ci
f|Quanto tempo ci ___ per arrivare? (brauchst du)|metti
f|Non ___ Marco. (kenne)|conosco
f|Non ___ dove abita. (weiss)|so
f|Non ___ a finire il lavoro. (schaffe)|riesco
f|Andate al cinema? ___ anch'io! (komme)|vengo
f|Posso ___ un amico alla festa? (mitbringen)|portare
f|La settimana ___ sono stato a Roma. (letzte)|scorsa
f|Il treno ___ alle otto. (fährt ab)|parte
m|«Ich kenne Rom gut.»|So bene Roma.;*Conosco bene Roma.|Orte und Personen → conoscere.
m|«Kommst du mit?»|Vai con me?;*Vieni con me?|Mitkommen → venire.
x|L'ultima settimana sono andata al mare.|La settimana scorsa sono andata al mare.|Vergangene Woche = scorsa.
p|Ordne zu|fare la spesa=einkaufen;fare due passi=spazieren gehen;fare finta=so tun als ob;fare in tempo=es rechtzeitig schaffen;fare colazione=frühstücken
d|Ci vogliono due ore per arrivare a Firenze.|Bis Florenz braucht man zwei Stunden.`});

/* ===== A2: Italienisch im Alltag ===== */
NEW.push({id:'a2-x-weg',k:'a',t:'Nach dem Weg fragen',s:'Scusi, dov\'è …? Vada dritto, giri a destra!',
r:`<h3>Fragen</h3>${tb('Deutsch|Italienisch','Entschuldigung, wo ist …?|Scusi, dov\'è …?','Wie komme ich zu …?|Come si arriva a …? / Per andare a …?','Gibt es hier in der Nähe eine Apotheke?|C\'è una farmacia qui vicino?','Ist es weit?|È lontano?','Wie lange braucht man zu Fuss?|Quanto ci vuole a piedi?')}
<h3>Wegbeschreibung (Lei-Imperativ)</h3>${tb('Italienisch|Deutsch','Vada sempre dritto.|Gehen Sie immer geradeaus.','Giri a destra / a sinistra.|Biegen Sie rechts / links ab.','Prenda la seconda strada a sinistra.|Nehmen Sie die zweite Strasse links.','Attraversi la piazza.|Überqueren Sie den Platz.','Continui fino al semaforo.|Gehen Sie weiter bis zur Ampel.','È a cinque minuti a piedi.|Es ist fünf Minuten zu Fuss.','È proprio qui dietro.|Es ist gleich hier hinten.')}
<p>Orientierung: all\'angolo (an der Ecke) · all\'incrocio (an der Kreuzung) · al semaforo · in fondo alla strada · davanti a · di fronte a · accanto a.</p>`,
w:`<h3>Dialog</h3><p>Du suchst in Florenz den Ponte Vecchio.</p><div class="box ach"><b>Kultur</b><ul><li>Viele Altstädte sind <b>ZTL</b> (zona a traffico limitato) – mit dem Auto darf man nicht hineinfahren, sonst gibt es eine Busse.</li><li>Wegbeschreibungen kommen oft mit viel Gestik und einem «sempre dritto!» – im Zweifel nach ein paar Minuten nochmals fragen.</li><li>Bei Fremden immer die Lei-Form: <i>Scusi</i>, nicht <i>Scusa</i>.</li></ul></div>`,
x:`Scusi, come si arriva al Ponte Vecchio? | Entschuldigung, wie komme ich zum Ponte Vecchio?
Vada sempre dritto fino alla piazza. | Gehen Sie immer geradeaus bis zum Platz.
Poi giri a destra e prenda la seconda strada a sinistra. | Dann biegen Sie rechts ab und nehmen die zweite Strasse links.
È lontano? | Ist es weit?
No, è a dieci minuti a piedi. | Nein, es ist zehn Minuten zu Fuss.
Grazie mille! – Prego, si figuri! | Vielen Dank! – Gern geschehen!`,
e:`m|Du fragst eine Passantin nach dem Bahnhof.|Dov'è stazione?;*Scusi, dov'è la stazione?;Scusa, stazione dove?
m|«Giri a sinistra» bedeutet …|Gehen Sie geradeaus.;*Biegen Sie links ab.;Biegen Sie rechts ab.
m|Du willst wissen, wie lange man zu Fuss braucht.|Quanto costa a piedi?;*Quanto ci vuole a piedi?;Quando a piedi?
f|Vada sempre ___. (geradeaus)|dritto/diritto
f|___ la piazza. (Überqueren Sie, attraversare)|attraversi
f|Prenda la ___ strada a destra. (zweite)|seconda
f|C'è una farmacia qui ___? (in der Nähe)|vicino
f|È a cinque minuti a ___. (zu Fuss)|piedi
f|Continui fino al ___. (Ampel)|semaforo
p|Ordne zu|all'angolo=an der Ecke;all'incrocio=an der Kreuzung;in fondo alla strada=am Ende der Strasse;di fronte a=gegenüber;accanto a=neben
o|Wie komme ich zum Dom?|Come si arriva al Duomo?
g|Wegbeschreibung|– Scusi, dov'è il museo? – [Vada] dritto, poi [giri] a destra. Il museo è [di] fronte alla chiesa.
d|Giri a sinistra al semaforo.|Biegen Sie an der Ampel links ab.`});

NEW.push({id:'a2-x-shop',k:'a',t:'Einkaufen & Kleidung',s:'Posso provare? Che taglia? Ce l\'ha in blu?',
r:`<h3>Im Kleidergeschäft</h3>${tb('Situation|Italienisch','Nur schauen|Posso dare un\'occhiata? – Certo, faccia pure!','Anprobieren|Vorrei provare questa giacca. Dov\'è il camerino?','Grösse|Che taglia porta? – La 42. · Che numero porta? (Schuhe) – Il 39.','Andere Grösse / Farbe|Ha una taglia più grande / più piccola? · Ce l\'ha in blu?','Passt es?|Mi sta bene? – Le sta benissimo! · È troppo stretto / largo / corto / lungo.','Preis|Quanto costa? / Quanto viene? · È in saldo? · C\'è uno sconto?','Kaufen / nicht kaufen|Lo prendo. · Ci penso, grazie.','Zahlen|Posso pagare con la carta? · Contanti o carta?')}
${tip('<b>Ce l\'ha</b> = haben Sie es (da)? Das «ce» verstärkt avere in der gesprochenen Sprache: <i>Ce l\'ha in nero? – Sì, ce l\'ho.</i>')}`,
w:`<h3>Dialog</h3><p>In einer Boutique in der Via Tornabuoni.</p><div class="box ach"><b>Kultur</b><ul><li><b>I saldi</b> (Ausverkauf) gibt es zweimal im Jahr: ab Anfang Januar und ab Anfang Juli.</li><li><b>Grössen</b> sind anders als in der Schweiz: Eine italienische 42 entspricht bei Damen ungefähr einer 38.</li><li>Beim Betreten grüsst man (Buongiorno!), beim Gehen verabschiedet man sich – auch wenn man nichts kauft.</li></ul></div>`,
x:`Buongiorno! Posso provare questo vestito? | Guten Tag! Kann ich dieses Kleid anprobieren?
Certo. Che taglia porta? | Natürlich. Welche Grösse tragen Sie?
La 42. Ce l'ha anche in rosso? | 42. Haben Sie es auch in Rot?
Sì, ecco. Il camerino è lì in fondo. | Ja, hier. Die Umkleide ist dort hinten.
Mi sta bene? – Le sta benissimo! | Steht es mir? – Es steht Ihnen wunderbar!
Allora lo prendo. Posso pagare con la carta? | Dann nehme ich es. Kann ich mit Karte zahlen?`,
e:`m|Du willst dich nur umschauen.|Voglio comprare tutto.;*Posso dare un'occhiata?;Mi sta bene?
m|Die Hose ist zu eng. Du sagst:|È troppo largo.;*È troppo stretto.;È troppo corto.
m|Du willst das Kleid in einer anderen Farbe.|Ha una taglia più grande?;*Ce l'ha in un altro colore?;È in saldo?
m|Du entscheidest dich, nicht zu kaufen.|Lo prendo.;*Ci penso, grazie.;Mi sta benissimo.
f|Vorrei ___ questa giacca. (anprobieren)|provare
f|Che ___ porta? (Kleidergrösse)|taglia
f|Che ___ porta? (Schuhgrösse)|numero
f|Ce l'___ in blu? (haben Sie)|ha
f|Dov'è il ___? (Umkleide)|camerino
f|È in ___? (im Ausverkauf)|saldo
p|Ordne zu|stretto=eng;largo=weit;corto=kurz;lungo=lang;sconto=Rabatt
o|Steht mir das?|Mi sta bene?
g|Im Laden|– Buongiorno, posso [provare] queste scarpe? – Certo, che [numero] porta? – Il 38. Mmh, sono un po' strette. Avete il [39]? – Sì, ecco. – Perfette, le [prendo]!
d|Posso pagare con la carta?|Kann ich mit Karte zahlen?`});

NEW.push({id:'a2-x-rist',k:'a',t:'Im Restaurant',s:'reservieren, bestellen, reklamieren, zahlen',
r:`<h3>Reservieren und ankommen</h3>${tb('Situation|Italienisch','Reservieren|Vorrei prenotare un tavolo per due per stasera alle otto.','Ankommen|Buonasera, abbiamo prenotato a nome Keller. · Avete un tavolo per quattro?','Speisekarte|Il menù, per favore. · Cosa ci consiglia?')}
<h3>Bestellen</h3>${tb('Gang|Beispiel','antipasto (Vorspeise)|Per antipasto prendiamo un tagliere di salumi.','primo (erster Gang: Pasta, Risotto, Suppe)|Come primo vorrei le pappardelle al cinghiale.','secondo (Fleisch oder Fisch)|Per secondo la bistecca alla fiorentina.','contorno (Beilage)|Come contorno patate arrosto.','dolce, caffè|Per dolce un tiramisù e poi un caffè.','Getränke|Da bere? – Un quarto / mezzo litro di vino rosso della casa e una bottiglia d\'acqua frizzante.')}
<h3>Reklamieren und zahlen</h3>${tb('Situation|Italienisch','Reklamieren|Scusi, la pasta è fredda. · Manca una forchetta. · Non è quello che ho ordinato.','Zahlen|Il conto, per favore. · Possiamo pagare separatamente? · È compreso il servizio?')}`,
w:`<h3>Dialog</h3><p>Abendessen in einer Trattoria in Florenz.</p><div class="box ach"><b>Kultur</b><ul><li>Auf der Rechnung steht oft <b>il coperto</b> (Gedeck, 1–4 €) – das ist normal und kein Trinkgeld.</li><li>Man muss nicht alle Gänge bestellen – ein primo oder ein secondo allein ist völlig in Ordnung.</li><li>Gegessen wird mittags etwa 12.30–14.30 Uhr und abends ab 19.30 Uhr. Pizza gibt es oft nur abends.</li><li><b>Alla romana</b> zahlen = die Rechnung durch alle teilen.</li><li>Cappuccino nach dem Essen? Lieber un caffè!</li></ul></div>`,
x:`Buonasera, abbiamo prenotato a nome Keller. | Guten Abend, wir haben auf den Namen Keller reserviert.
Prego, accomodatevi. Ecco il menù. | Bitte, nehmen Sie Platz. Hier ist die Karte.
Cosa ci consiglia? | Was empfehlen Sie uns?
La ribollita è buonissima oggi. | Die Ribollita ist heute ausgezeichnet.
Allora come primo una ribollita, e per secondo la bistecca. | Dann als ersten Gang eine Ribollita und als zweiten das Steak.
E da bere? – Mezzo litro di vino rosso della casa. | Und zu trinken? – Einen halben Liter Rotwein des Hauses.
Il conto, per favore. Possiamo pagare con la carta? | Die Rechnung, bitte. Können wir mit Karte zahlen?`,
e:`m|Du rufst an, um einen Tisch zu reservieren.|Voglio mangiare stasera.;*Vorrei prenotare un tavolo per stasera.;Avete cibo?
m|Du willst eine Empfehlung.|Cosa mangia?;*Cosa ci consiglia?;Cosa costa?
m|Deine Suppe ist kalt.|La zuppa è calda, grazie.;*Scusi, la zuppa è fredda.;Manca la zuppa.
m|Was ist «il primo»?|*der erste Gang (Pasta, Risotto);die Vorspeise;das Dessert
m|Ihr wollt getrennt zahlen.|Paghiamo alla romana.;*Possiamo pagare separatamente?;Il conto è compreso?
f|Vorrei ___ un tavolo per due. (reservieren)|prenotare
f|Come ___ prendo le lasagne. (erster Gang)|primo
f|Per ___ vorrei il pesce. (zweiter Gang)|secondo
f|Come ___ insalata mista. (Beilage)|contorno
f|Scusi, manca una ___. (Gabel)|forchetta
p|Ordne zu|antipasto=Vorspeise;contorno=Beilage;dolce=Dessert;coperto=Gedeck;conto=Rechnung
o|Was empfehlen Sie uns?|Cosa ci consiglia?
g|Bestellen|– Buonasera, cosa [prendete]? – Come [primo] gli spaghetti alle vongole e per [secondo] il pollo. – E da [bere]? – Una bottiglia d'acqua [naturale].
d|Il conto, per favore.|Die Rechnung, bitte.`});

NEW.push({id:'a2-x-viag',k:'a',t:'Bahnhof & Hotel',s:'un biglietto per Firenze – una camera doppia, per favore',
r:`<h3>Am Bahnhof</h3>${tb('Situation|Italienisch','Ticket kaufen|Un biglietto per Firenze, per favore.','Einfach oder retour?|Solo andata o andata e ritorno?','Gleis|Da quale binario parte il treno per Pisa? – Dal binario 5.','Umsteigen|Devo cambiare? – Sì, a Bologna.','Verspätung|Il treno è in ritardo di venti minuti.','Entwerten|Devo convalidare il biglietto?','Reservation|C\'è la prenotazione obbligatoria?')}
<h3>Im Hotel</h3>${tb('Situation|Italienisch','Ankommen|Buonasera, ho una prenotazione a nome Keller.','Zimmer fragen|Avete una camera libera per stanotte?','Zimmerart|una camera singola / doppia (zwei Betten) / matrimoniale (Doppelbett)','Frühstück|La colazione è compresa? A che ora è?','Abreise|A che ora è il check-out?','Problem|Il riscaldamento non funziona. · Non c\'è l\'acqua calda.')}`,
w:`<h3>Dialog</h3><p>Am Bahnhof Santa Maria Novella und danach im Hotel.</p><div class="box ach"><b>Kultur</b><ul><li><b>Regionalzug-Tickets</b> muss man vor dem Einsteigen <b>entwerten</b> (convalidare) – am Automaten am Gleis. Sonst kann es eine Busse geben. Online gekaufte Tickets haben oft eine feste Zeit.</li><li>Für die Schnellzüge (Frecciarossa, Italo) braucht man eine Platzreservation – sie ist im Ticket enthalten.</li><li>Im Hotel zahlt man oft eine <b>tassa di soggiorno</b> (Kurtaxe) separat.</li></ul></div>`,
x:`Un biglietto per Pisa, per favore. | Ein Ticket nach Pisa, bitte.
Solo andata o andata e ritorno? | Einfach oder retour?
Andata e ritorno. Da quale binario parte? | Retour. Von welchem Gleis fährt er?
Dal binario sette. Si ricordi di convalidare il biglietto! | Von Gleis sieben. Denken Sie daran, das Ticket zu entwerten!
Buonasera, ho una prenotazione a nome Keller. | Guten Abend, ich habe auf den Namen Keller reserviert.
Ecco la chiave, camera 12. La colazione è dalle sette alle dieci. | Hier ist der Schlüssel, Zimmer 12. Frühstück gibt es von sieben bis zehn.`,
e:`m|Du willst eine Hin- und Rückfahrt.|Solo andata.;*Andata e ritorno.;Ritorno solo.
m|Du willst wissen, von welchem Gleis der Zug fährt.|Dov'è il treno?;*Da quale binario parte?;Quando arriva il binario?
m|Du suchst ein Zimmer mit Doppelbett.|una camera singola;*una camera matrimoniale;una camera doppia con due letti
m|Die Heizung funktioniert nicht.|Il riscaldamento è compreso.;*Il riscaldamento non funziona.;Non c'è riscaldamento libero.
f|Un ___ per Firenze, per favore. (Ticket)|biglietto
f|Il treno è in ___. (Verspätung)|ritardo
f|Devo ___ a Bologna? (umsteigen)|cambiare
f|Ho una ___ a nome Rossi. (Reservation)|prenotazione
f|La colazione è ___? (inbegriffen)|compresa
p|Ordne zu|binario=Gleis;convalidare=entwerten;in ritardo=verspätet;camera singola=Einzelzimmer;chiave=Schlüssel
o|Ist das Frühstück inbegriffen?|La colazione è compresa?
g|Am Schalter|– Buongiorno, un biglietto [per] Siena. – Solo [andata]? – No, andata e [ritorno]. – Sono 19 euro. Il treno parte dal [binario] 4.
d|Da quale binario parte il treno per Roma?|Von welchem Gleis fährt der Zug nach Rom?`});

NEW.push({id:'a2-x-med',k:'a',t:'Beim Arzt & in der Apotheke',s:'Mi fa male … Ho la febbre. Ha qualcosa per …?',
r:`<h3>Beschwerden beschreiben</h3>${tb('Deutsch|Italienisch','Mir tut … weh.|Mi fa male la testa. · Mi fanno male i piedi. (wie piacere!)','Ich habe Hals- / Kopf- / Bauch- / Zahnweh.|Ho mal di gola / di testa / di pancia / di denti.','Ich habe Fieber / Schnupfen / Husten.|Ho la febbre / il raffreddore / la tosse.','Mir ist schwindlig.|Mi gira la testa.','Ich bin allergisch gegen …|Sono allergico/allergica a …','Seit drei Tagen.|Da tre giorni.')}
<h3>In der Apotheke</h3>${tb('Deutsch|Italienisch','Haben Sie etwas gegen …?|Ha qualcosa per il mal di gola?','Braucht es ein Rezept?|Ci vuole la ricetta?','Wie oft am Tag?|Quante volte al giorno?','Wo ist die nächste Notfallapotheke?|Dov\'è la farmacia di turno?')}
<h3>Körperteile</h3><p>la testa (Kopf) · gli occhi (Augen) · l\'orecchio (Ohr) · la gola (Hals) · la schiena (Rücken) · la pancia (Bauch) · il braccio – le braccia (Arm) · la mano – le mani (Hand) · la gamba (Bein) · il ginocchio – le ginocchia (Knie) · il piede (Fuss)</p>
${tip('<b>Mi fa male</b> + Singular, <b>mi fanno male</b> + Plural – genau wie bei piacere: <i>Mi fa male la schiena. Mi fanno male le gambe.</i>')}`,
w:`<h3>Dialog</h3><p>In einer Apotheke in Florenz.</p><div class="box ach"><b>Kultur</b><ul><li>Apotheken erkennt man am <b>grünen Kreuz</b>. Nachts und am Wochenende hat immer eine <b>farmacia di turno</b> offen – der Aushang an jeder Apotheke zeigt, welche.</li><li>Viele leichte Medikamente bekommt man in der Apotheke mit Beratung – die Apothekerinnen und Apotheker helfen gern.</li><li><b>Notfall: 112</b> (europaweit). Die Notaufnahme im Spital heisst <b>pronto soccorso</b>.</li></ul></div>`,
x:`Buongiorno, ho mal di gola e un po' di febbre. | Guten Tag, ich habe Halsweh und etwas Fieber.
Da quanto tempo? | Seit wann?
Da due giorni. Ha qualcosa per il mal di gola? | Seit zwei Tagen. Haben Sie etwas gegen Halsweh?
Sì, queste pastiglie. Non ci vuole la ricetta. | Ja, diese Lutschtabletten. Es braucht kein Rezept.
Quante volte al giorno? | Wie oft am Tag?
Come scritto sulla confezione. E se non passa, vada dal medico. | Wie auf der Packung steht. Und wenn es nicht vorbeigeht, gehen Sie zum Arzt.`,
e:`m|Dein Kopf tut weh.|Ho male la testa.;*Mi fa male la testa.;Mi fanno male la testa.
m|Deine Füsse tun weh.|Mi fa male i piedi.;*Mi fanno male i piedi.;Ho male i piedi.|Plural → fanno.
m|Du hast Schnupfen.|Ho la tosse.;*Ho il raffreddore.;Ho la febbre.
m|Du fragst, ob du ein Rezept brauchst.|*Ci vuole la ricetta?;Dov'è la ricetta?;Ho la ricetta di cucina?
f|Ho mal di ___. (Hals)|gola
f|Ho la ___. (Fieber)|febbre
f|Mi ___ la testa. (schwindlig)|gira
f|Sono ___ alla penicillina. (allergisch – Frau)|allergica
f|___ tre giorni. (seit)|da
f|Ha qualcosa ___ la tosse? (gegen)|per
p|Ordne zu|la gola=Hals;la schiena=Rücken;la pancia=Bauch;la gamba=Bein;il ginocchio=Knie
o|Mir tut der Rücken weh.|Mi fa male la schiena.
g|In der Apotheke|– Buongiorno, mi fa [male] la pancia. – Da quanto [tempo]? – Da [ieri]. Ha qualcosa? – Sì, prenda queste e se non passa, vada dal [medico].
d|Mi fanno male le gambe.|Mir tun die Beine weh.`});

/* ===== A2: Ergänzungen bestehender Themen ===== */
MORE['a2-ppa']=`x|Ho mangiato già.|Ho già mangiato.|Kurze Adverbien stehen zwischen Hilfsverb und Partizip.
u|Setze ins Passato prossimo|Compro il pane.|ho comprato il pane
g|Gestern|Ieri [ho lavorato] (lavorare) fino alle sei, poi [ho cucinato] (cucinare) e [ho guardato] (guardare) un film.
p|Ordne die Partizipien zu|parlare=parlato;vendere=venduto;dormire=dormito;capire=capito;avere=avuto
d|Ieri ho comprato un libro.|Gestern habe ich ein Buch gekauft.`;
MORE['a2-ppe']=`x|Anna è andato al cinema.|Anna è andata al cinema.|Mit essere passt sich das Partizip an.
u|Setze ins Passato prossimo|Le ragazze partono alle sei.|le ragazze sono partite alle sei
g|Ausflug|Sabato [sono andata] (andare, io – Frau) a Siena. [Sono partita] (partire) alle otto e [sono tornata] (tornare) la sera.
p|Ordne die Partizipien zu|fare=fatto;dire=detto;vedere=visto;prendere=preso;aprire=aperto
d|Siamo arrivati a Roma alle dieci.|Wir sind um zehn in Rom angekommen.`;
MORE['a2-rifl']=`f|Marco e Anna si ___ (conoscere) da anni.|conoscono|Gegenseitig: sie kennen sich.
x|Io mi ho lavato.|Io mi sono lavato.|Reflexive Verben → essere.
u|Setze ins Passato prossimo|Ci divertiamo.|ci siamo divertiti/ci siamo divertite
g|Mein Morgen|Ogni mattina [mi sveglio] (svegliarsi) alle sei, [mi alzo] (alzarsi) e [mi faccio] (farsi) la doccia.
d|Ci sentiamo domani!|Wir hören uns morgen!`;
MORE['a2-imp']=`x|Da bambino ho giocato sempre a calcio.|Da bambino giocavo sempre a calcio.|Gewohnheit früher → Imperfetto.
u|Setze ins Imperfetto|Fa freddo.|faceva freddo
p|Ordne die Imperfetto-Formen zu|essere=ero;fare=facevo;dire=dicevo;bere=bevevo;avere=avevo
d|Quando ero piccola, abitavo in campagna.|Als ich klein war, wohnte ich auf dem Land.`;
MORER['a2-fut']=`<h3>Futuro anteriore (A2+)</h3><p><b>Futuro von avere/essere + Partizip</b>: <i>avrò finito, sarò arrivato</i>. Man braucht es für etwas, das in der Zukunft <b>vor</b> etwas anderem abgeschlossen ist: <i>Dopo che avrò finito, uscirò.</i> Und für <b>Vermutungen über die Vergangenheit</b>: <i>Marco non è venuto – avrà perso il treno.</i> (Er hat wohl den Zug verpasst.)</p>`;
MORE['a2-fut']=`f|Dopo che ___ (finire, io) il lavoro, andrò in vacanza.|avrò finito
f|Marco non è arrivato: ___ (perdere) il treno. (Vermutung)|avrà perso
x|Domani sarò a Roma e andarò al Colosseo.|Domani sarò a Roma e andrò al Colosseo.|andare → andr-.
u|Setze ins Futuro|Vengo domani.|verrò domani
p|Ordne zu|essere=sarò;avere=avrò;venire=verrò;volere=vorrò;bere=berrò
d|L'anno prossimo andremo in Sicilia.|Nächstes Jahr fahren wir nach Sizilien.`;
MORER['b1-cond']=`<h3>Noch mehr Gebrauch</h3><ul><li><b>Vorschlag:</b> <i>Potremmo andare al mare!</i> (Wir könnten …)</li><li><b>Wunsch:</b> <i>Avrei voglia di un gelato.</i></li><li><b>Rat:</b> <i>Al posto tuo, io prenderei il treno.</i></li></ul><h3>Condizionale passato (A2+)</h3><p><b>Condizionale von avere/essere + Partizip</b>: <i>avrei voluto, sarei venuto</i> = ich hätte gewollt, ich wäre gekommen. <i>Sarei venuto, ma ero malato.</i></p>`;
MORE['b1-cond']=`f|___ (potere, noi) andare al cinema! (Vorschlag)|potremmo
f|Al posto tuo, io ___ (prendere) il treno.|prenderei
f|Ieri ___ (volere, io) venire, ma non ho potuto.|avrei voluto
x|Mi piacerei visitare Roma.|Mi piacerebbe visitare Roma.|Das Subjekt ist «visitare Roma» → 3. Person.
u|Mach den Satz höflich|Voglio un bicchiere d'acqua.|vorrei un bicchiere d'acqua
d|Potrebbe chiudere la finestra, per favore?|Könnten Sie bitte das Fenster schliessen?`;
MORER['b1-imper']=`<h3>Infinitiv als Anweisung</h3><p>In Rezepten, Anleitungen und auf Schildern steht oft einfach der Infinitiv: <i>Tagliare la cipolla. Mescolare bene. Non fumare. Spingere.</i></p>`;
MORE['b1-imper']=`f|Prego, ___ (accomodarsi, Lei)!|si accomodi
f|___ (girare, Lei) a destra.|giri
f|Il libro? ___ (prendere, tu – mit lo)!|prendilo
x|Non parla! (zu einem Freund: Sprich nicht!)|Non parlare!|Verneinung bei tu: non + Infinitiv.
u|Bilde den Imperativ (voi)|Voi aprite il libro.|aprite il libro
p|Ordne den Lei-Imperativ zu|venire=venga;andare=vada;fare=faccia;dire=dica;prendere=prenda
d|Vada dritto e poi giri a sinistra.|Gehen Sie geradeaus und dann links.`;
MORER['a2-poss']=`<h3>Wem gehört das?</h3><p><b>Di chi è?</b> = Wem gehört das? – <i>È mio / mia.</i> · <i>È di Marco.</i> Nach essere kann der Artikel wegfallen: <i>Questa borsa è mia.</i></p>`;
MORE['a2-poss']=`f|Di ___ è questa borsa? – È mia.|chi
x|La mia madre è italiana.|Mia madre è italiana.|Familie im Singular ohne Artikel.
u|Ersetze durch ein Possessiv (seine)|la macchina di Marco|la sua macchina
g|Familie|[Mia] madre si chiama Rosa. [I miei] fratelli abitano a Roma e [la loro] casa è grande.
d|I miei genitori abitano a Firenze.|Meine Eltern wohnen in Florenz.`;
MORE['a2-ogg']=`f|Il libro? ___ ho letto. (es)|l'
f|Le chiavi? Non ___ trovo.|le
x|Ho visto Anna e l'ho salutato.|Ho visto Anna e l'ho salutata.|Partizip passt sich an «la» an.
u|Ersetze das Objekt durch ein Pronomen|Compro il giornale.|lo compro
g|Dialog|– Hai visto Marco? – Sì, [l'ho] visto ieri e [gli] ho dato il libro.
d|Ti chiamo stasera.|Ich rufe dich heute Abend an.`;
MORE['b1-comb']=`f|Ci vuole tanto tempo? – Sì, ___ vuole un'ora.|ci
x|Hai fratelli? – Sì, ho due.|Hai fratelli? – Sì, ne ho due.|Bei Mengen braucht es ne.
u|Ersetze durch kombinierte Pronomen|Do il libro a Marco.|glielo do
d|Te lo prometto.|Ich verspreche es dir.`;
MORE['b1-rel']=`f|È la persona di ___ ti ho parlato.|cui
x|Il ragazzo con che esco è simpatico.|Il ragazzo con cui esco è simpatico.|Nach Präposition → cui.
u|Verbinde mit «che»|Ho un'amica. L'amica abita a Roma.|ho un'amica che abita a roma
d|Questo è il libro di cui ti ho parlato.|Das ist das Buch, von dem ich dir erzählt habe.`;

/* Niveau-Beschreibungen */
LV[1].desc='Erzählen, vergleichen, planen und im Alltag zurechtkommen: alle Vergangenheitsformen, Futuro, Condizionale, Imperativ, Pronomen, Präpositionen und viele feste Ausdrücke.';
LV[2].title='Mittelstufe';LV[2].desc='Meinungen, Wünsche und Bedingungen ausdrücken: Congiuntivo und Bedingungssätze. Wird noch ausgebaut (Passiv, indirekte Rede, Passato remoto).';
