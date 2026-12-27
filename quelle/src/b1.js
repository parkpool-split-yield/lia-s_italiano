/* ===== B1: neue Grammatikthemen ===== */
NEW.push({id:'b1-cpass',t:'Congiuntivo passato',s:'Penso che sia partito. Spero che tu abbia dormito bene.',
r:`<h3>Bildung</h3><p><b>Congiuntivo presente</b> von avere oder essere + <b>Partizip</b>. Hilfsverb und Angleichung wie beim Passato prossimo.</p>
${conjT(['parlare','andare'],'congp')}
<h3>Gebrauch</h3><p>Der Hauptsatz steht in der <b>Gegenwart</b> (penso, spero, è strano …), und die Handlung im Nebensatz ist <b>schon passiert</b>:</p>
${tb('Hauptsatz (jetzt)|Nebensatz gleichzeitig|Nebensatz vorher','Penso che …|Marco <b>sia</b> a casa.|Marco <b>sia partito</b> ieri.','Spero che …|tu <b>stia</b> bene.|tu <b>abbia dormito</b> bene.','È strano che …|Anna non <b>chiami</b>.|Anna non <b>abbia chiamato</b>.')}
${ach('<ul><li><b>Gleiche Person</b> → di + Infinito passato: <i>Penso <b>di aver</b> capito</i> (nicht «che io abbia capito»). <i>Sono contenta <b>di essere</b> venuta.</i></li><li>Pronomen vor dem Hilfsverb: <i>Credo che l\'abbia già visto.</i></li><li>Nach Konjunktionen wie benché: <i>Benché abbia studiato, non ha passato l\'esame.</i></li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Wenn du eine Meinung, Hoffnung, ein Gefühl oder einen Zweifel über etwas <b>Vergangenes</b> äusserst: <i>Spero che vi siate divertiti! Mi dispiace che tu non sia potuto venire. Non credo che abbia capito.</i></p>${tip('Denk in zwei Schritten: 1. Braucht der Auslöser den Congiuntivo (penso che, spero che …)? 2. Ist die Handlung gleichzeitig (→ presente) oder vorher (→ passato)?')}`,
x:`Penso che Marco sia partito ieri. | Ich glaube, Marco ist gestern abgereist.
Spero che tu abbia dormito bene. | Ich hoffe, du hast gut geschlafen.
Mi dispiace che non siate venuti. | Schade, dass ihr nicht gekommen seid.
Non credo che abbia capito. | Ich glaube nicht, dass er verstanden hat.
Penso di aver capito. | Ich glaube, ich habe verstanden.`,
e:`c|fare|congp
c|andare|congp
f|Penso che Marco ___ (partire) ieri.|sia partito
f|Spero che tu ___ (dormire) bene.|abbia dormito
f|È strano che Anna non ___ (chiamare).|abbia chiamato
f|Credo che ___ (arrivare, loro) già.|siano arrivati/siano arrivate
f|Mi dispiace che voi non ___ (venire) alla festa.|siate venuti/siate venute
f|Benché ___ (studiare, lui) molto, non ha passato l'esame.|abbia studiato
f|Non sono sicura che Luca ___ (capire).|abbia capito
f|È possibile che io ___ (sbagliare).|abbia sbagliato
f|Penso ___ aver capito. (gleiche Person)|di
m|«Ich glaube, dass sie gestern gekommen ist.»|Credo che è venuta ieri.;*Credo che sia venuta ieri.;Credo che venga ieri.
m|«Ich hoffe, ich habe nichts vergessen.»|Spero che io non abbia dimenticato niente.;*Spero di non aver dimenticato niente.|Gleiche Person → di + Infinito passato.
x|Penso che Giulia ha già mangiato.|Penso che Giulia abbia già mangiato.|penso che → Congiuntivo.
u|Setze in den Congiuntivo passato|Penso che parta.|penso che sia partito/penso che sia partita
p|Ordne die Formen zu|mangiare=abbia mangiato;uscire=sia uscito;dormire=abbia dormito;tornare=sia tornato;fare=abbia fatto
d|Spero che tu abbia passato una bella giornata.|Ich hoffe, du hattest einen schönen Tag.`});

NEW.push({id:'b1-conc',t:'Zeitenfolge beim Congiuntivo',s:'penso che sia – pensavo che fosse – vorrei che venissi',
r:`<h3>Die Zeitenfolge (concordanza dei tempi)</h3><p>Welche Form des Congiuntivo du brauchst, hängt von der Zeit des <b>Hauptsatzes</b> ab und davon, ob der Nebensatz gleichzeitig, vorher oder nachher passiert.</p>
${tb('Hauptsatz|gleichzeitig|vorher|nachher','<b>Gegenwart</b><br>penso, credo, spero, è importante|Congiuntivo presente<br>che <b>sia</b>|Congiuntivo passato<br>che <b>sia stato</b>|Futuro / Cong. presente<br>che <b>sarà</b> / che <b>sia</b>','<b>Vergangenheit</b> oder Condizionale<br>pensavo, ho pensato, credevo, vorrei|Congiuntivo imperfetto<br>che <b>fosse</b>|Congiuntivo trapassato<br>che <b>fosse stato</b>|Condizionale passato<br>che <b>sarebbe stato</b>')}
<h3>Congiuntivo trapassato</h3><p><b>Congiuntivo imperfetto</b> von avere/essere + Partizip: <i>che io avessi fatto, che io fossi andato/a</i>.</p>${conjT(['avere','andare'],'congtrap')}
${ach('<ul><li><b>vorrei che</b> verlangt immer den Congiuntivo imperfetto: <i>Vorrei che tu venissi.</i></li><li>Ebenso <b>come se</b> (als ob) und <b>magari</b> (wenn doch nur): <i>Parla come se fosse il capo. Magari fosse vero!</i></li><li>Die Zukunft aus Sicht der Vergangenheit steht im <b>Condizionale passato</b> (Indikativ): <i>Ero sicuro che sarebbe venuto.</i></li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Sobald du in der Vergangenheit erzählst, was jemand dachte, hoffte oder wollte: <i>Pensavo che fosse più facile. Speravo che tu venissi. Non sapevo che si fossero sposati.</i> Im Deutschen hilft oft der Konjunktiv: «Ich dachte, es <b>wäre</b> einfacher.»</p>${tip('Faustregel: Hauptsatz jetzt → presente/passato. Hauptsatz früher oder «vorrei» → imperfetto/trapassato.')}`,
x:`Pensavo che fosse più facile. | Ich dachte, es wäre einfacher.
Vorrei che tu venissi con me. | Ich hätte gern, dass du mitkommst.
Non sapevo che si fossero sposati. | Ich wusste nicht, dass sie geheiratet hatten.
Era importante che tutti capissero. | Es war wichtig, dass alle verstanden.
Ero sicuro che sarebbe venuto. | Ich war sicher, dass er kommen würde.`,
e:`f|Penso che Marco ___ (essere) a casa adesso.|sia
f|Pensavo che Marco ___ (essere) a casa.|fosse
f|Credevo che tu ___ (partire) già ieri.|fossi partito/fossi partita
f|Vorrei che tu ___ (venire) con me.|venissi
f|Speravo che voi ___ (avere) più tempo.|aveste
f|Non sapevo che Anna ___ (sposarsi) l'anno scorso.|si fosse sposata
f|Era importante che tutti ___ (capire).|capissero
f|Mi piacerebbe che loro ___ (restare) ancora un po'.|restassero
f|Pensavo che il film ___ (finire) prima. (vorher)|fosse finito
f|Ero sicuro che lui ___ (venire). (später)|sarebbe venuto
m|«Vorrei che tu ___ più spesso.»|chiami;*chiamassi;chiameresti|vorrei che + Congiuntivo imperfetto.
m|«Pensavo che ___ vero.»|sia;*fosse;è|Hauptsatz in der Vergangenheit → imperfetto.
x|Vorrei che tu vieni alla festa.|Vorrei che tu venissi alla festa.|vorrei che → Congiuntivo imperfetto.
u|Setze den Hauptsatz in die Vergangenheit (pensavo che …)|Penso che sia stanco.|pensavo che fosse stanco
p|Ordne die Formen zu (Congiuntivo imperfetto)|essere=fossi;stare=stessi;dare=dessi;fare=facessi;dire=dicessi
d|Pensavo che fosse più facile.|Ich dachte, es wäre einfacher.`});

NEW.push({id:'b1-cong2',t:'Congiuntivo nach Konjunktionen & Relativsätzen',s:'benché, affinché, prima che, purché – cerco qualcuno che sappia …',
r:`<h3>Konjunktionen mit Congiuntivo</h3>${tb('Konjunktion|Bedeutung|Beispiel','benché / sebbene / nonostante|obwohl|Benché sia stanca, esco.','affinché / perché|damit|Te lo spiego affinché tu capisca.','prima che|bevor (andere Person)|Chiamala prima che parta.','senza che|ohne dass|È uscito senza che nessuno lo vedesse.','a meno che (non)|es sei denn|Vengo, a meno che non piova.','purché / a condizione che|vorausgesetzt dass|Ti presto la macchina, purché tu guidi piano.','nel caso (che) / qualora|falls|Nel caso tu abbia domande, chiamami.')}
<p><b>Mit Indikativ</b> dagegen: perché (weil), <b>anche se</b> (auch wenn), siccome, dopo che, quando.</p>
<h3>Congiuntivo im Relativsatz</h3><ul><li>Bei etwas <b>Gesuchtem, Unbestimmtem</b>: <i>Cerco un appartamento che <b>abbia</b> un balcone.</i></li><li>Nach einem <b>Superlativ</b>: <i>È il film più bello che io <b>abbia</b> mai visto.</i></li><li>Nach einer <b>Verneinung</b>: <i>Non c\'è nessuno che <b>sappia</b> la risposta.</i></li></ul>
<h3>«… auch immer»</h3><p><b>chiunque</b> (wer auch immer) · <b>qualunque / qualsiasi</b> (welche(r) auch immer) · <b>dovunque</b> (wo auch immer) · <b>comunque</b> (wie auch immer) – alle mit Congiuntivo: <i>Chiunque chiami, non ci sono.</i></p>
${ach('<ul><li><b>prima che</b> nur bei verschiedenen Personen – bei gleicher Person: <b>prima di</b> + Infinitiv: <i>Mangio prima di uscire.</i></li><li><b>anche se</b> (Indikativ) und <b>benché</b> (Congiuntivo) bedeuten fast dasselbe – verwechsle die Modi nicht.</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Diese Konjunktionen machen deine Sätze präziser und eleganter: Bedingungen (<i>purché</i>), Ziele (<i>affinché</i>), Einschränkungen (<i>benché</i>). Der Relativsatz mit Congiuntivo ist typisch für Wohnungs- oder Jobsuche: <i>Cerchiamo una persona che parli tedesco.</i></p>`,
x:`Benché sia stanca, esco con gli amici. | Obwohl ich müde bin, gehe ich mit Freunden aus.
Te lo spiego affinché tu capisca. | Ich erkläre es dir, damit du es verstehst.
Vengo, a meno che non piova. | Ich komme, es sei denn, es regnet.
Cerco un appartamento che abbia un balcone. | Ich suche eine Wohnung, die einen Balkon hat.
È la città più bella che abbia mai visto. | Es ist die schönste Stadt, die ich je gesehen habe.
Chiunque chiami, non ci sono. | Wer auch immer anruft, ich bin nicht da.`,
e:`f|Benché ___ (essere, io) stanca, esco.|sia
f|Ti spiego tutto affinché tu ___ (capire).|capisca
f|Telefonale prima che ___ (partire, lei).|parta
f|Sono uscito senza che nessuno mi ___ (vedere).|vedesse|Hauptsatz in der Vergangenheit → imperfetto.
f|Vengo, a meno che non ___ (piovere).|piova
f|Puoi usare la macchina, purché tu ___ (guidare) piano.|guidi
f|Cerco una casa che ___ (avere) un giardino.|abbia
f|È il libro più bello che io ___ (leggere). (je gelesen habe)|abbia letto
f|Non c'è nessuno che ___ (sapere) la risposta.|sappia
f|___ chiami, non rispondo. (Wer auch immer)|chiunque
f|Nel caso ___ (avere, tu) domande, chiamami.|abbia/avessi
m|«Obwohl es regnet, gehe ich spazieren.»|Anche se piova, esco.;*Benché piova, esco.;Benché piove, esco.|anche se + Indikativ, benché + Congiuntivo.
m|«Ich esse, bevor ich gehe.» (gleiche Person)|Mangio prima che esca.;*Mangio prima di uscire.|Gleiche Person → prima di + Infinitiv.
x|Lo faccio affinché tu sei felice.|Lo faccio affinché tu sia felice.|affinché → Congiuntivo.
x|Anche se sia tardi, vengo.|Anche se è tardi, vengo.|anche se → Indikativ.
p|Ordne die Bedeutung zu|benché=obwohl;affinché=damit;prima che=bevor;purché=vorausgesetzt dass;a meno che=es sei denn
d|È la città più bella che abbia mai visto.|Es ist die schönste Stadt, die ich je gesehen habe.`});

NEW.push({id:'b1-ind',t:'Indirekte Rede',s:'Ha detto che sarebbe venuto. Mi ha chiesto se …',
r:`<h3>Einleitung in der Gegenwart: kaum Änderungen</h3><p>«Sono stanco.» → <i>Dice che <b>è</b> stanco.</i> Es ändert sich nur die Person.</p>
<h3>Einleitung in der Vergangenheit: die Zeiten verschieben sich</h3>${tb('direkte Rede|indirekte Rede (ha detto che …)|Beispiel','Presente|Imperfetto|«Sono stanco.» → era stanco','Passato prossimo|Trapassato prossimo|«Ho perso il treno.» → aveva perso il treno','Futuro|Condizionale passato|«Verrò.» → sarebbe venuto','Imperativo|di + Infinito|«Chiudi la porta!» → mi ha detto di chiudere la porta','Congiuntivo presente|Congiuntivo imperfetto|«Penso che sia vero.» → pensava che fosse vero','Imperfetto, Trapassato, Condizionale passato|bleiben gleich|«Ero stanco.» → era stanco')}
<h3>Weitere Änderungen</h3>${tb('direkt|indirekt','io, mio|lui/lei, suo','qui / qua|lì / là','questo|quello','oggi|quel giorno','domani|il giorno dopo','ieri|il giorno prima','adesso|allora, in quel momento')}
<h3>Indirekte Fragen</h3><p>Ja/Nein-Fragen mit <b>se</b> (ob): «Hai fame?» → <i>Mi ha chiesto <b>se</b> avevo fame.</i> Fragewörter bleiben: «Dove abiti?» → <i>Mi ha chiesto <b>dove</b> abitavo.</i></p>`,
w:`<h3>Wann brauchst du das?</h3><p>Immer, wenn du weitererzählst, was jemand gesagt hat – im Gespräch, bei der Arbeit, in Nachrichten: <i>Il capo ha detto che la riunione era spostata. Mia madre mi ha chiesto se tornavo per Natale.</i></p>${tip('Stell dir vor, du schiebst alles einen Schritt in die Vergangenheit: jetzt → damals, Zukunft → «würde»-Form in der Vergangenheit.')}`,
x:`Dice che è stanco. | Er sagt, er sei müde.
Ha detto che era stanco. | Er hat gesagt, er sei müde.
Ha detto che sarebbe venuto il giorno dopo. | Er hat gesagt, er komme am nächsten Tag.
Mi ha detto di chiudere la porta. | Er hat mir gesagt, ich solle die Tür schliessen.
Mi ha chiesto se avevo fame. | Er hat mich gefragt, ob ich Hunger hätte.
Mi ha chiesto dove abitavo. | Er hat mich gefragt, wo ich wohne.`,
e:`u|Indirekte Rede (Dice che …)|«Sono stanco.»|dice che è stanco
u|Indirekte Rede (Ha detto che …)|«Sono stanco.»|ha detto che era stanco
u|Indirekte Rede (Ha detto che …)|«Ho perso il treno.»|ha detto che aveva perso il treno
u|Indirekte Rede (Ha detto che …)|«Verrò domani.»|ha detto che sarebbe venuto il giorno dopo
u|Indirekte Rede (Mi ha detto di …)|«Chiudi la porta!»|mi ha detto di chiudere la porta
u|Indirekte Rede (Mi ha chiesto se …)|«Hai fame?»|mi ha chiesto se avevo fame
u|Indirekte Rede (Mi ha chiesto dove …)|«Dove abiti?»|mi ha chiesto dove abitavo
f|Anna ha detto che ___ (arrivare) il giorno dopo.|sarebbe arrivata
f|Marco ha detto che ___ (lavorare) in banca. (jetzt, aus seiner Sicht)|lavorava
f|Mi ha chiesto ___ volevo venire. (ob)|se
f|«domani» wird in der indirekten Rede zu «il giorno ___».|dopo
f|«qui» wird zu «___».|lì/là
m|«Verrò.» → Ha detto che …|verrà;verrebbe;*sarebbe venuto|Zukunft aus Sicht der Vergangenheit → Condizionale passato.
x|Luca ha detto che è stanco ieri sera.|Luca ha detto che era stanco ieri sera.|Einleitung in der Vergangenheit → Imperfetto.
p|Ordne die Zeitverschiebung zu|Presente=Imperfetto;Passato prossimo=Trapassato prossimo;Futuro=Condizionale passato;Imperativo=di + Infinito;Congiuntivo presente=Congiuntivo imperfetto
d|Mi ha detto che sarebbe arrivato tardi.|Er hat mir gesagt, dass er spät ankommen würde.`});

NEW.push({id:'b1-pass',t:'Passiv',s:'è stato costruito – viene servito – va convalidato',
r:`<h3>Passiv mit essere</h3><p><b>essere + Partizip</b> (+ <b>da</b> für den Urheber). Das Partizip passt sich an das Subjekt an.</p>
${tb('Zeit|Beispiel','Presente|La casa <b>è costruita</b> in legno.','Passato prossimo|Il Duomo <b>è stato costruito</b> nel Medioevo.','Imperfetto|La città <b>era circondata</b> da mura.','Futuro|La mostra <b>sarà inaugurata</b> domani.')}
<p><i>La Cappella Sistina è stata dipint<b>a</b> <b>da</b> Michelangelo.</i></p>
<h3>Passiv mit venire: der Vorgang</h3><p><b>venire + Partizip</b> betont, dass etwas gemacht <b>wird</b> – aber nur in einfachen Zeiten: <i>La pizza <b>viene servita</b> calda. I libri <b>vengono letti</b> da molti studenti.</i></p>
<h3>andare + Partizip: «muss … werden»</h3><p><i>Il biglietto <b>va convalidato</b>.</i> (Das Ticket muss entwertet werden.) · <i>Le medicine <b>vanno prese</b> dopo i pasti.</i></p>
${ach('<ul><li><b>venire</b> und <b>andare</b> gehen nicht in zusammengesetzten Zeiten – dort nur essere: <i>è stato costruito</i>.</li><li>Oft einfacher: <b>si passivante</b> (A2): <i>Si vendono biglietti.</i></li><li>Aktiv → Passiv: Das Objekt wird zum Subjekt, das Subjekt kommt mit da.</li></ul>')}`,
w:`<h3>Wann brauchst du das Passiv?</h3><p>Wenn das <b>Ergebnis</b> oder die Sache wichtiger ist als wer etwas tut: in Nachrichten, Geschichte, Kunst und Anleitungen. In Florenz liest du es überall: <i>Il Ponte Vecchio fu costruito nel 1345. La statua è stata realizzata da Michelangelo.</i></p>`,
x:`Il Duomo è stato costruito nel Medioevo. | Der Dom wurde im Mittelalter gebaut.
La Gioconda è stata dipinta da Leonardo. | Die Mona Lisa wurde von Leonardo gemalt.
La pizza viene servita calda. | Die Pizza wird heiss serviert.
Il biglietto va convalidato. | Das Ticket muss entwertet werden.
La mostra sarà inaugurata domani. | Die Ausstellung wird morgen eröffnet.`,
e:`f|Il Duomo ___ costruito nel Medioevo. (wurde – Passato prossimo)|è stato
f|La Divina Commedia è stata scritta ___ Dante.|da
f|Queste case sono state ___ (costruire) nel 1900.|costruite
f|La pizza ___ servita subito. (venire, Presente)|viene
f|I libri ___ letti da molti studenti. (venire, Presente)|vengono
f|Il biglietto ___ convalidato prima di salire. (muss – andare)|va
f|Le finestre ___ chiuse la sera. (müssen – andare)|vanno
f|La mostra ___ inaugurata domani. (Futuro)|sarà
m|«Il biglietto va convalidato» bedeutet …|Das Ticket geht kaputt.;*Das Ticket muss entwertet werden.;Das Ticket wurde entwertet.
m|venire + Partizip geht nicht im …|*Passato prossimo;Presente;Futuro|Zusammengesetzte Zeiten nur mit essere.
x|La lettera è stato scritta da Anna.|La lettera è stata scritta da Anna.|Alles passt sich an lettera an.
u|Setze ins Passiv|Michelangelo ha dipinto la Cappella Sistina.|la cappella sistina è stata dipinta da michelangelo
u|Setze ins Passiv (mit venire)|Molti turisti visitano Firenze.|firenze viene visitata da molti turisti
p|Ordne zu|è stato costruito=wurde gebaut;viene costruito=wird gerade gebaut;va costruito=muss gebaut werden;si costruisce=man baut;sarà costruito=wird gebaut werden
d|Il Ponte Vecchio è stato costruito nel Trecento.|Der Ponte Vecchio wurde im 14. Jahrhundert gebaut.`});

NEW.push({id:'b1-rem',t:'Passato remoto',s:'fu, ebbe, fece, nacque – die Zeit der Geschichte und der Märchen',
r:`<h3>Wofür gibt es den Passato remoto?</h3><p>Für Ereignisse, die <b>abgeschlossen und weit weg</b> sind und keinen Bezug zur Gegenwart haben: Geschichte, Biografien, Romane, Märchen. Im Norden Italiens sagt man im Alltag fast immer Passato prossimo, im Süden hört man den Passato remoto auch gesprochen. Für B1 genügt es, ihn sicher zu <b>erkennen</b>.</p>
<h3>Regelmässige Formen</h3>${conjT(['parlare','credere','dormire'],'rem')}
<h3>Die wichtigsten unregelmässigen Formen</h3>${conjT(['essere','avere','fare'],'rem')}
${tb('Infinitiv|io|lui/lei|loro','dire|dissi|disse|dissero','venire|venni|venne|vennero','vedere|vidi|vide|videro','prendere|presi|prese|presero','mettere|misi|mise|misero','scrivere|scrissi|scrisse|scrissero','nascere|nacqui|nacque|nacquero','volere|volli|volle|vollero','sapere|seppi|seppe|seppero','conoscere|conobbi|conobbe|conobbero')}
${tip('Muster «1-3-3»: Bei den unregelmässigen Verben sind meist nur <b>io</b>, <b>lui/lei</b> und <b>loro</b> unregelmässig – die anderen Formen kommen regelmässig vom Infinitiv: dissi, <i>dicesti</i>, disse, <i>dicemmo</i>, <i>diceste</i>, dissero.')}`,
w:`<h3>Wo begegnet er dir?</h3><p>Auf Museumsschildern, in Reiseführern, Romanen und Märchen: <i>Dante nacque a Firenze nel 1265. Lorenzo de\' Medici fu un grande mecenate. C\'era una volta un re che ebbe tre figlie …</i></p><p>Kombiniert wird er wie der Passato prossimo mit dem Imperfetto: Imperfetto für Hintergrund, Passato remoto für die Ereignisse.</p>`,
x:`Dante nacque a Firenze nel 1265. | Dante wurde 1265 in Florenz geboren.
Lorenzo de' Medici fu un grande mecenate. | Lorenzo de' Medici war ein grosser Förderer der Künste.
Michelangelo scolpì il David. | Michelangelo meisselte den David.
C'era una volta un re che ebbe tre figlie. | Es war einmal ein König, der drei Töchter bekam.
Il principe disse: «Ti amo.» | Der Prinz sagte: «Ich liebe dich.»`,
e:`c|parlare|rem
c|essere|rem
m|«Dante nacque a Firenze.» – «nacque» ist …|*Passato remoto von nascere;Imperfetto von nascere;Futuro von nascere
m|Welche Zeit passt typischerweise zu einem Märchen?|Futuro;*Passato remoto;Condizionale
f|Michelangelo ___ (nascere) nel 1475.|nacque
f|Garibaldi ___ (essere) un eroe.|fu
f|I Medici ___ (avere) un grande potere.|ebbero
f|Il re ___ (dire): «Basta!»|disse
f|Quella sera loro ___ (vedere) un fantasma.|videro
f|Leonardo ___ (dipingere) la Gioconda.|dipinse
f|Io ___ (parlare) con lui una volta sola.|parlai
p|Ordne den Infinitiv zu|fece=fare;disse=dire;venne=venire;prese=prendere;scrisse=scrivere
u|Setze ins Passato prossimo (gesprochen)|Andò a Roma.|è andato a roma/è andata a roma
u|Setze ins Passato prossimo|Ebbero un figlio.|hanno avuto un figlio
g|Märchen|C'era una volta un re che [aveva] (avere, Imperfetto) tre figlie. Un giorno la più giovane [andò] (andare, Passato remoto) nel bosco e [incontrò] (incontrare, Passato remoto) un lupo.
d|C'era una volta una principessa.|Es war einmal eine Prinzessin.`});

NEW.push({id:'b1-ger',t:'Satzverkürzung: Gerundium, Partizip, Infinitiv',s:'camminando – avendo finito – finito il lavoro – dopo aver mangiato',
r:`<h3>Gerundio presente (gleichzeitig)</h3>${tb('Bedeutung|Beispiel','Zeit (während)|<b>Camminando</b> per Firenze, ho visto il Duomo.','Grund (weil)|<b>Essendo</b> stanco, sono rimasto a casa.','Bedingung (wenn)|<b>Studiando</b> ogni giorno, imparerai presto.','Art und Weise (indem)|È arrivato <b>correndo</b>. Sbagliando s\'impara.')}
<h3>Gerundio passato (vorher)</h3><p><b>avendo / essendo + Partizip</b> = nachdem / weil … schon: <i><b>Avendo finito</b> il lavoro, sono uscito. <b>Essendo arrivata</b> tardi, ha perso il treno.</i></p>
<h3>Participio passato allein</h3><p>Sehr elegant, vor allem geschrieben: <i><b>Finito</b> il lavoro, siamo andati al bar.</i> (= Nachdem wir die Arbeit beendet hatten) · <i><b>Arrivati</b> a Roma, abbiamo chiamato.</i> Das Partizip passt sich an.</p>
<h3>Infinito passato</h3><p><b>aver / essere + Partizip</b>: <i>dopo <b>aver mangiato</b> · credo di <b>aver capito</b> · mi dispiace di <b>essere arrivato</b> tardi</i>.</p>
${ach('<ul><li>Das Subjekt des Gerundiums ist das <b>gleiche</b> wie im Hauptsatz.</li><li>Pronomen werden angehängt: <i>vedendo<b>lo</b>, avendo<b>gli</b> parlato</i>.</li><li>Hilfsverb wie im Passato prossimo: <i>dopo <b>essere</b> arrivato</i> (nicht «avere arrivato»).</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Diese Formen machen Sätze kürzer und eleganter. Im Gespräch reicht oft ein Nebensatz (<i>mentre camminavo …</i>), aber in Texten, Nachrichten und Büchern begegnen dir diese Verkürzungen ständig. Für B1 wichtig: verstehen und die häufigsten selbst benutzen (<i>dopo aver …, camminando …</i>).</p>`,
x:`Camminando per Firenze, ho visto il Duomo. | Beim Spazieren durch Florenz habe ich den Dom gesehen.
Essendo stanco, sono rimasto a casa. | Weil ich müde war, bin ich zu Hause geblieben.
Avendo finito il lavoro, sono uscito. | Nachdem ich die Arbeit beendet hatte, bin ich ausgegangen.
Finito il lavoro, siamo andati al bar. | Nach der Arbeit sind wir in die Bar gegangen.
Dopo aver mangiato, faccio un pisolino. | Nach dem Essen mache ich ein Nickerchen.
Sbagliando s'impara. | Aus Fehlern lernt man.`,
e:`f|___ (camminare) per Firenze, ho visto il Duomo.|camminando
f|___ (essere) stanco, sono rimasto a casa.|essendo
f|___ (studiare) ogni giorno, imparerai presto.|studiando
f|___ (finire, io) il lavoro, sono uscito. (Gerundio passato)|avendo finito
f|___ (arrivare) tardi, Anna ha perso il treno. (Gerundio passato)|essendo arrivata
f|___ il lavoro, siamo andati al bar. (Partizip allein: finire)|finito
f|Dopo ___ mangiato, faccio un pisolino.|aver/avere
f|Mi dispiace di ___ arrivato tardi.|essere
f|Credo di ___ capito.|aver/avere
m|«Avendo mangiato troppo, …» bedeutet …|*Weil ich zu viel gegessen hatte, …;Während ich zu viel ass, …;Um zu viel zu essen, …
m|«Arrivati a Roma, …» bedeutet …|*Als wir in Rom angekommen waren, …;Um nach Rom zu kommen, …;Obwohl wir nach Rom kamen, …
u|Verkürze mit dem Gerundium|Mentre leggevo, ho sentito un rumore.|leggendo ho sentito un rumore
u|Verkürze mit dem Partizip|Dopo che abbiamo finito la cena, siamo usciti.|finita la cena siamo usciti
x|Dopo avere arrivato, ho chiamato.|Dopo essere arrivato, ho chiamato.|arrivare → essere.
p|Ordne zu|camminando=beim Gehen;avendo finito=nachdem ich beendet hatte;finito il lavoro=nach der Arbeit;dopo aver mangiato=nach dem Essen;sbagliando=indem man Fehler macht
d|Sbagliando s'impara.|Aus Fehlern lernt man.`});

NEW.push({id:'b1-pver',t:'Pronominalverben',s:'andarsene, farcela, cavarsela, prendersela – Dammelo! Vattene!',
r:`<h3>Verben mit festen Pronomen</h3><p>Diese Verben haben ein oder zwei Pronomen fest eingebaut und eine eigene Bedeutung:</p>
${tb('Verb|Bedeutung|Presente|Passato prossimo','<b>andarsene</b>|weggehen|me ne vado, te ne vai, se ne va, ce ne andiamo, ve ne andate, se ne vanno|me ne sono andato/a','<b>farcela</b>|es schaffen|ce la faccio, ce la fai, ce la fa …|ce l\'ho fatta','<b>cavarsela</b>|zurechtkommen|me la cavo, te la cavi …|me la sono cavata','<b>prendersela</b>|sich ärgern, übelnehmen|me la prendo …|Non te la prendere!','<b>avercela con</b>|sauer sein auf|ce l\'ho con te|–','<b>sentirsela</b>|sich trauen, Lust haben|non me la sento|–','<b>smetterla</b>|aufhören (mit etwas Lästigem)|smettila!|–','<b>metterci / volerci</b>|Zeit brauchen / es braucht|ci metto un\'ora · ci vuole un\'ora|ci ho messo · ci è voluto')}
<h3>Kombinierte Pronomen am Imperativ und Infinitiv</h3><p>Angehängt und oft verdoppelt: <i><b>Dammelo!</b> (gib es mir) · <b>Diglielo!</b> (sag es ihm) · <b>Vattene!</b> (geh weg) · Voglio <b>dirtelo</b>. · Non <b>farlo</b>!</i></p>
${ach('<ul><li><b>me ne frego</b> (umgangssprachlich: das ist mir egal) – hört man oft, ist aber salopp.</li><li>Bei farcela verändert sich «la» im Passato prossimo nicht: <i>Ce l\'ho fatt<b>a</b></i> (das Partizip passt sich an «la» an).</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Diese Verben sind typisch für gesprochenes Italienisch und klingen sehr natürlich: <i>Non ce la faccio più! (Ich kann nicht mehr!) · Me ne vado! · Come te la cavi con l\'italiano? – Me la cavo!</i></p>`,
x:`È tardi, me ne vado. | Es ist spät, ich gehe.
Non ce la faccio più! | Ich kann nicht mehr!
Ce l'ho fatta! | Ich habe es geschafft!
Come te la cavi con l'italiano? – Me la cavo. | Wie kommst du mit dem Italienischen zurecht? – Es geht.
Non te la prendere! | Nimm es nicht übel!
Dammelo, per favore. | Gib es mir, bitte.`,
e:`f|È tardi, me ne ___. (andare)|vado
f|Ce la ___? – Sì, ce la faccio! (tu)|fai
f|Finalmente ce l'ho ___! (geschafft)|fatta
f|Non te la ___! (ärgere dich nicht)|prendere
f|Come te la cavi con l'italiano? – Me la ___ abbastanza bene.|cavo
f|Quanto tempo ci ___ per arrivare? (brauchst du)|metti
f|Ieri sera ce ne ___ presto. (andarsene, noi – Passato prossimo)|siamo andati/siamo andate
f|Non me la ___ di guidare di notte. (traue mich nicht)|sento
f|Il libro? ___! (gib es mir – dare)|dammelo
f|Devi dirlo a Marco: ___! (sag es ihm – dire)|diglielo
m|«Ce l'ha con me» bedeutet …|*Er ist sauer auf mich.;Er hat es dabei.;Er schafft es mit mir.
m|«Vattene!» bedeutet …|Komm her!;*Geh weg!;Bleib hier!
x|Io ne vado adesso.|Io me ne vado adesso.|andarsene braucht beide Pronomen.
p|Ordne zu|farcela=es schaffen;andarsene=weggehen;cavarsela=zurechtkommen;prendersela=sich ärgern;sentirsela=sich trauen
d|Non ce la faccio più!|Ich kann nicht mehr!`});

NEW.push({id:'b1-fare',t:'fare & lasciare + Infinitiv',s:'Faccio riparare la macchina. Fammi sapere! Lasciami parlare!',
r:`<h3>fare + Infinitiv = lassen (veranlassen)</h3><p><i><b>Faccio riparare</b> la macchina.</i> (Ich lasse das Auto reparieren.) · <i>Il professore <b>fa leggere</b> il testo agli studenti.</i> · Reflexiv: <i>Mi sono <b>fatta tagliare</b> i capelli.</i></p><p>Pronomen stehen vor fare: <i><b>La</b> faccio riparare. <b>Gliel\'</b>ho fatto leggere.</i> – beim Imperativ angehängt: <i><b>Fammi</b> vedere!</i></p>
<h3>lasciare + Infinitiv = lassen (erlauben)</h3><p><i><b>Lasciami</b> parlare!</i> (Lass mich reden!) · <i>Non mi <b>lasciano</b> uscire.</i></p>
<h3>Feste Ausdrücke</h3>${tb('Ausdruck|Bedeutung','far vedere|zeigen','far sapere|Bescheid geben','far entrare|hereinlassen','far ridere / piangere|zum Lachen / Weinen bringen','far aspettare|warten lassen','lasciar perdere|sein lassen, vergessen')}`,
w:`<h3>Wann brauchst du das?</h3><p>Für Dienstleistungen (<i>faccio lavare, faccio riparare</i>), höfliche Aufforderungen (<i>Mi faccia sapere</i> – Geben Sie mir Bescheid) und alltägliche Wendungen (<i>Fammi vedere! Lascia perdere!</i>).</p>${tip('Deutsch hat nur «lassen» – Italienisch unterscheidet: veranlassen = <b>fare</b>, erlauben = <b>lasciare</b>.')}`,
x:`Domani faccio riparare la macchina. | Morgen lasse ich das Auto reparieren.
Mi sono fatta tagliare i capelli. | Ich habe mir die Haare schneiden lassen.
Fammi vedere! | Lass mich sehen!
Mi faccia sapere, per favore. | Geben Sie mir bitte Bescheid.
Lasciami parlare! | Lass mich reden!
Lascia perdere! | Vergiss es!`,
e:`f|Domani ___ riparare la macchina. (io)|faccio
f|___ vedere! (lass mich sehen – tu)|fammi
f|___ sapere! (gib mir Bescheid – tu)|fammi
f|___ parlare! (lass mich reden – erlauben)|lasciami
f|Mi sono ___ tagliare i capelli. (Frau)|fatta
f|I miei genitori non mi ___ uscire la sera. (erlauben)|lasciano
f|Questo film mi fa ___. (lachen)|ridere
f|La macchina? L'ho fatta ___. (reparieren)|riparare
f|Prego, faccia ___ il signore! (eintreten)|entrare
m|«Ich lasse das Auto waschen.»|Lascio lavare la macchina.;*Faccio lavare la macchina.;Lavo fare la macchina.|veranlassen = fare.
m|«Lass mich in Ruhe!»|Fammi in pace!;*Lasciami in pace!;Lasciami pace!
x|Ho fatto riparato la bici.|Ho fatto riparare la bici.|Nach fare steht der Infinitiv.
u|Ersetze das Objekt durch ein Pronomen|Faccio riparare la bici.|la faccio riparare
p|Ordne zu|far vedere=zeigen;far sapere=Bescheid geben;far entrare=hereinlassen;far ridere=zum Lachen bringen;lasciar perdere=sein lassen
d|Fammi sapere se vieni.|Gib mir Bescheid, ob du kommst.`});

NEW.push({id:'b1-conn',t:'Satzverbindungen & falsche Freunde',s:'tuttavia, eppure, visto che, finché, inoltre, insomma – camera ≠ Kamera',
r:`<h3>Verbindungswörter für längere Texte</h3>${tb('Funktion|Wörter','Gegensatz|però, tuttavia, eppure (und doch), invece, mentre (während – Gegensatz), comunque (trotzdem), anzi (im Gegenteil), nonostante (trotz)','Grund|dato che, visto che, poiché, siccome · grazie a (dank), a causa di (wegen)','Folge|quindi, perciò, per questo, così, di conseguenza','Zeit|appena, finché (non) (bis / solange), da quando (seit), ogni volta che, nel frattempo','Struktur|innanzitutto, prima di tutto, inoltre (ausserdem), per quanto riguarda (was … betrifft), infine, in conclusione, insomma (kurz gesagt)','Meinung|secondo me, a mio parere, in realtà, infatti (tatsächlich – bestätigt!)')}
<h3>Falsche Freunde</h3>${tb('Italienisch|bedeutet|nicht','camera|Zimmer|Kamera (= macchina fotografica)','caldo|warm, heiss|kalt','morbido|weich|morbid','attualmente|zurzeit|aktuell (= attuale)','eventualmente|gegebenenfalls|eventuell im Sinn von vielleicht (= forse)','fattoria|Bauernhof|Fabrik (= fabbrica)','gentile|freundlich|gentil','salire|einsteigen, hinaufgehen|salzen (= salare)')}
${ach('<ul><li><b>infatti</b> bestätigt immer, was vorher gesagt wurde («Hai fame? – Sì, infatti!»). Für einen Widerspruch: <b>invece</b> oder <b>in realtà</b>.</li><li>«siccome che» ist falsch – nur <b>siccome</b>.</li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><p>Auf B1 erzählst und argumentierst du in mehreren Sätzen – in Gesprächen, E-Mails und kurzen Texten. Mit diesen Verbindungswörtern klingt dein Italienisch strukturiert und flüssig: <i>Innanzitutto …, inoltre …, però …, insomma …</i></p>`,
x:`Ero stanco, comunque sono uscito. | Ich war müde, trotzdem bin ich ausgegangen.
Visto che piove, prendiamo l'ombrello. | Da es regnet, nehmen wir den Schirm.
Lui ama il mare, mentre io preferisco la montagna. | Er liebt das Meer, während ich die Berge vorziehe.
Non è brutto, anzi, è bellissimo! | Es ist nicht hässlich, im Gegenteil, es ist wunderschön!
Aspetto qui finché non arrivi. | Ich warte hier, bis du kommst.
Insomma, mi piace molto. | Kurz gesagt, es gefällt mir sehr.`,
e:`f|Ero stanco, ___ sono uscito. (trotzdem)|comunque/tuttavia/eppure/però
f|___ che piove, prendiamo l'ombrello. (Da …)|visto/dato
f|Lui ama il mare, ___ io preferisco la montagna. (während)|mentre
f|Non è brutto, ___, è bellissimo! (im Gegenteil)|anzi
f|Aspetto qui ___ non arrivi. (bis)|finché
f|Da ___ abito a Firenze, sono felice. (seit)|quando
f|Ho perso il treno a ___ dello sciopero. (wegen)|causa
f|Per quanto ___ il prezzo, va bene. (betrifft)|riguarda
f|Non ho studiato, ___ ho preso un brutto voto. (deshalb)|perciò/quindi/per questo
m|«infatti» bedeutet …|*tatsächlich (bestätigt);im Gegenteil;trotzdem
m|«camera» bedeutet …|Kamera;*Zimmer;Kammerkonzert
p|Falsche Freunde – ordne zu|camera=Zimmer;caldo=warm;morbido=weich;attualmente=zurzeit;eventualmente=gegebenenfalls
g|Argumentieren|[Innanzitutto] (zuerst) la città è bellissima. [Inoltre] (ausserdem) la gente è simpatica. [Insomma] (kurz gesagt), mi piace molto.
x|Siccome che piove, resto a casa.|Siccome piove, resto a casa.|Nur siccome, ohne che.
d|Visto che è tardi, torno a casa.|Da es spät ist, gehe ich nach Hause.`});

/* ===== B1: Italienisch im Alltag ===== */
NEW.push({id:'b1-x-opi',k:'a',t:'Meinung sagen & diskutieren',s:'Secondo me … Sono d\'accordo. Non direi …',
r:`<h3>Meinung äussern</h3>${tb('Ausdruck|Achtung','Secondo me … / Per me … / A mio parere …|+ Indikativ','Penso che … / Credo che … / Mi sembra che …|+ Congiuntivo','Sono convinto/a che …|+ Congiuntivo','Sono sicuro/a che …|+ Indikativ')}
<h3>Nachfragen, zustimmen, widersprechen</h3>${tb('Funktion|Ausdrücke','nachfragen|Cosa ne pensi? · Tu che ne dici? · Sei d\'accordo?','zustimmen|Sono d\'accordo. · Hai ragione. · Esatto! · Assolutamente sì. · Anch\'io la penso così.','teilweise|In parte sì, però … · Può darsi, ma … · Dipende.','widersprechen|Non sono d\'accordo. · Non direi. · Secondo me ti sbagli. · Non è proprio così.','höflich widersprechen|Capisco il tuo punto di vista, però … · Sì, ma d\'altra parte …','Zeit gewinnen|Beh … · Allora … · Dunque … · Come dire …')}`,
w:`<h3>Dialog</h3><p>Zwei Freunde diskutieren, ob man in Florenz ein Auto braucht.</p><div class="box ach"><b>Kultur</b><ul><li>Diskussionen sind in Italien oft lebhaft, laut und mit viel Gestik – das heisst nicht, dass jemand wütend ist.</li><li>Sich ins Wort zu fallen ist weniger unhöflich als im deutschsprachigen Raum.</li><li>Ein freundliches «Hai ragione, però …» macht Widerspruch leichter.</li></ul></div>`,
x:`Secondo me a Firenze la macchina non serve. | Meiner Meinung nach braucht man in Florenz kein Auto.
Mah, non sono d'accordo. Per andare in campagna è utile. | Hm, da bin ich nicht einverstanden. Um aufs Land zu fahren, ist es praktisch.
Hai ragione, però in centro è un problema. | Du hast recht, aber im Zentrum ist es ein Problem.
Sì, questo è vero. Tu che ne dici della bici? | Ja, das stimmt. Was hältst du vom Velo?
Penso che sia la soluzione migliore! | Ich glaube, das ist die beste Lösung!`,
e:`m|Du willst die Meinung deines Freundes wissen.|Cosa pensi tu?;*Cosa ne pensi?;Pensi che cosa?
m|Du stimmst völlig zu.|*Assolutamente sì!;Non direi.;Dipende.
m|Du widersprichst höflich.|Ti sbagli completamente!;*Capisco il tuo punto di vista, però …;Hai ragione!
m|«Penso che ___ una buona idea.»|è;*sia;sarà|penso che + Congiuntivo.
m|«Secondo me ___ una buona idea.»|*è;sia|secondo me + Indikativ.
f|Sono d'___. (einverstanden)|accordo
f|Hai ___. (Recht)|ragione
f|Tu che ne ___? (sagst du)|dici
f|Anch'io la ___ così. (denke)|penso
f|Può ___, ma non sono sicura. (sein)|darsi
p|Ordne zu|Non direi.=Das würde ich nicht sagen.;Dipende.=Es kommt darauf an.;Esatto!=Genau!;Può darsi.=Kann sein.;Ti sbagli.=Du irrst dich.
o|Ich bin nicht einverstanden.|Non sono d'accordo.
g|Diskussion|– [Secondo] me il centro dovrebbe essere senza macchine. – Sono [d'accordo], però i negozi ne soffrono. – Mah, [dipende].
d|Capisco il tuo punto di vista, però non sono d'accordo.|Ich verstehe deinen Standpunkt, aber ich bin nicht einverstanden.`});

NEW.push({id:'b1-x-tel',k:'a',t:'Telefonieren & Termine',s:'Pronto? – Glielo passo. – Vorrei spostare l\'appuntamento.',
r:`<h3>Am Telefon</h3>${tb('Situation|Italienisch','abnehmen|Pronto? · Pronto, chi parla?','sich melden|Sono Laura Keller. / Parla Laura Keller.','jemanden verlangen|Vorrei parlare con la signora Rossi. · Me la passa?','verbinden|Un attimo, gliela passo. · Resti in linea.','nicht da|Mi dispiace, non c\'è. Vuole lasciare un messaggio?','Rückruf|Può dirle di richiamarmi?','Probleme|Non la sento bene. · È caduta la linea. · Può ripetere il numero?')}
<h3>Termine</h3>${tb('Situation|Italienisch','vereinbaren|Vorrei fissare un appuntamento. · Le va bene giovedì alle tre?','verschieben|Purtroppo devo spostare l\'appuntamento. · Possiamo rimandare a lunedì?','absagen|Devo disdire l\'appuntamento.','bestätigen|Le confermo l\'appuntamento per martedì. · Mi faccia sapere.')}`,
w:`<h3>Dialog</h3><p>Du rufst in einer Sprachschule in Florenz an.</p><div class="box ach"><b>Kultur</b><ul><li>Am Telefon meldet man sich mit <b>«Pronto?»</b> – wörtlich «bereit?».</li><li>Mit Firmen und Behörden immer die Lei-Form.</li><li>Unter Freunden sind <b>Sprachnachrichten</b> (vocali) sehr beliebt.</li></ul></div>`,
x:`Pronto, Scuola Dante, buongiorno! | Hallo, Scuola Dante, guten Tag!
Buongiorno, sono Laura Keller. Vorrei parlare con la signora Bini. | Guten Tag, hier ist Laura Keller. Ich möchte gern mit Frau Bini sprechen.
Un attimo, gliela passo. | Einen Moment, ich verbinde Sie.
Mi dispiace, la signora Bini non c'è. Vuole lasciare un messaggio? | Leider ist Frau Bini nicht da. Möchten Sie eine Nachricht hinterlassen?
Sì, può dirle che devo spostare l'appuntamento di giovedì? | Ja, können Sie ihr sagen, dass ich den Termin vom Donnerstag verschieben muss?
Certo, la faccio richiamare. | Natürlich, ich lasse Sie zurückrufen.`,
e:`m|Du nimmst das Telefon ab.|Ciao, chi sei?;*Pronto?;Buongiorno, arrivederci!
m|Du willst mit Herrn Neri sprechen.|Dov'è il signor Neri?;*Vorrei parlare con il signor Neri.;Mi passi Neri!
m|Die Verbindung ist schlecht.|*Non la sento bene.;Non la vedo bene.;Non la capisco male.
m|Du musst einen Termin verschieben.|Devo fissare l'appuntamento.;*Devo spostare l'appuntamento.;Devo confermare l'appuntamento.
f|Pronto, chi ___? (spricht)|parla
f|Un attimo, glielo ___. (verbinde – passare)|passo
f|Vuole lasciare un ___? (Nachricht)|messaggio
f|Può dirgli di ___? (zurückrufen)|richiamarmi
f|Vorrei ___ un appuntamento. (vereinbaren)|fissare
f|Purtroppo devo ___ l'appuntamento. (absagen)|disdire
p|Ordne zu|fissare=vereinbaren;spostare=verschieben;disdire=absagen;confermare=bestätigen;richiamare=zurückrufen
o|Passt Ihnen Donnerstag um drei?|Le va bene giovedì alle tre?
g|Telefonat|– [Pronto]? – Buongiorno, sono Marco Keller. Vorrei [parlare] con il dottor Neri. – Mi dispiace, non [c'è]. Vuole lasciare un [messaggio]?
d|È caduta la linea, la richiamo subito.|Die Verbindung ist abgebrochen, ich rufe Sie sofort zurück.`});

NEW.push({id:'b1-x-mail',k:'a',t:'E-Mails schreiben',s:'Gentile signora … Cordiali saluti – Ciao Marco … Un abbraccio',
r:`<h3>Formelle E-Mail</h3>${tb('Teil|Ausdrücke','Anrede|Gentile signora Rossi, · Gentile dottor Bianchi, · Egregio professore, (sehr formell) · Spettabile ditta, (an eine Firma)','Einstieg|Le scrivo per … · In riferimento alla Sua email del 3 marzo …','Bitte|Le sarei grato/a se potesse … · Potrebbe gentilmente …?','Anhang|In allegato Le invio …','Schluss|In attesa di un Suo cortese riscontro, … · Resto a disposizione per ulteriori informazioni.','Gruss|Cordiali saluti · Distinti saluti')}
<h3>Informelle E-Mail</h3>${tb('Teil|Ausdrücke','Anrede|Ciao Marco, · Caro Marco, · Cara Anna,','Einstieg|Come stai? · Scusa se non ti ho scritto prima! · Ti scrivo per …','Schluss|Fammi sapere! · Scrivimi presto!','Gruss|Un abbraccio · Baci · Un saluto · A presto!')}
${tip('In formellen Briefen schreibt man die Lei-Formen oft gross: <i>Le scrivo, la Sua email, La ringrazio</i>.')}`,
w:`<h3>Beispiel</h3><p>Du schreibst einer Sprachschule wegen eines Kurses.</p><div class="box ach"><b>Kultur</b><ul><li>Italienische formelle E-Mails sind höflicher und länger als deutsche – ein «Gentile» und ein Condizionale («Le sarei grata …») gehören dazu.</li><li>Titel verwenden: dottore/dottoressa, professore/professoressa, avvocato.</li><li>Nach der Anrede steht ein Komma, danach geht es klein weiter.</li></ul></div>`,
x:`Gentile signora Bini, | Sehr geehrte Frau Bini
Le scrivo per avere informazioni sul corso di italiano di luglio. | ich schreibe Ihnen, um Informationen über den Italienischkurs im Juli zu erhalten.
Le sarei grata se potesse inviarmi il programma e i prezzi. | Ich wäre Ihnen dankbar, wenn Sie mir das Programm und die Preise schicken könnten.
In attesa di un Suo cortese riscontro, Le porgo cordiali saluti. | In Erwartung Ihrer freundlichen Antwort grüsse ich Sie herzlich.
Laura Keller | Laura Keller`,
e:`m|Du schreibst an eine Professorin.|Ciao professoressa,;*Gentile professoressa Neri,;Cara Neri,
m|Passender Schluss für eine formelle E-Mail:|Baci!;*Cordiali saluti;Un abbraccio
m|Du schreibst an deinen Freund Luca.|Egregio Luca,;*Caro Luca,;Spettabile Luca,
m|«In allegato Le invio …» bedeutet …|*Im Anhang sende ich Ihnen …;Ich lade Sie ein …;Ich warte auf …
f|Gentile signor Rossi, Le ___ per chiedere un'informazione. (schreibe)|scrivo
f|Le sarei ___ se potesse rispondermi. (dankbar – Frau)|grata
f|In ___ Le invio il modulo. (im Anhang)|allegato
f|Resto a ___ per ulteriori informazioni. (zur Verfügung)|disposizione
f|___ saluti (herzliche Grüsse, formell)|cordiali
f|Un ___ e a presto! (Umarmung)|abbraccio
p|Ordne zu (formell → informell)|Gentile …=Caro …;Cordiali saluti=Un abbraccio;Le scrivo=Ti scrivo;Potrebbe …?=Potresti …?;La ringrazio=Ti ringrazio
g|Formelle E-Mail|[Gentile] dottoressa Rossi, Le [scrivo] per confermare l'appuntamento di martedì. In [allegato] Le invio i documenti. [Cordiali] saluti, Marco Keller
u|Mach die Bitte formell (Lei, Condizionale)|Puoi mandarmi il programma?|potrebbe mandarmi il programma
d|Le sarei grata se potesse rispondermi presto.|Ich wäre Ihnen dankbar, wenn Sie mir bald antworten könnten.`});

NEW.push({id:'b1-x-rac',k:'a',t:'Erlebnisse & Pläne erzählen',s:'Sai cosa mi è successo? Ma dai! – Ho intenzione di …',
r:`<h3>Eine Geschichte erzählen</h3>${tb('Funktion|Ausdrücke','Einstieg|Sai cosa mi è successo? · Ti devo raccontare una cosa! · Indovina chi ho incontrato!','Ablauf|All\'inizio … · Un giorno … · Mentre … · A un certo punto … · All\'improvviso … · Poi … · Alla fine … · Insomma …','Gefühle|Ero contentissima. · Che paura! · Non ci potevo credere!')}
<h3>Als Zuhörer reagieren</h3><p>Davvero? · Ma dai! (Echt jetzt?) · Non ci credo! · Che bello! · Che sfortuna! · Che fortuna! · E poi? · E allora? · Cosa hai fatto?</p>
<h3>Über Pläne sprechen</h3>${tb('Ausdruck|Bedeutung','Ho intenzione di …|Ich habe vor, …','Ho in programma di …|Ich plane, …','Penso di …|Ich denke daran, …','Mi piacerebbe …|Ich würde gern …','Se tutto va bene, …|Wenn alles gut geht, …','Non vedo l\'ora di …|Ich kann es kaum erwarten, …')}`,
w:`<h3>Dialog</h3><p>Giulia erzählt ihrer Freundin von ihrem Wochenende.</p><div class="box ach"><b>Kultur</b><ul><li>Italienerinnen und Italiener erzählen gern ausführlich und mit viel Gefühl – und erwarten, dass der Zuhörer mitgeht («Ma dai! Davvero?»).</li><li>Mit «Insomma …» kommt man zum Punkt oder schliesst ab.</li></ul></div>`,
x:`Sai cosa mi è successo sabato? | Weisst du, was mir am Samstag passiert ist?
No, dimmi! | Nein, erzähl!
Ero in piazza e all'improvviso ho visto il mio ex. | Ich war auf der Piazza und plötzlich habe ich meinen Ex gesehen.
Ma dai! E poi? | Echt jetzt? Und dann?
Abbiamo preso un caffè e alla fine è stato carino. | Wir haben einen Kaffee getrunken und am Ende war es nett.
E quest'estate cosa fai? – Ho intenzione di andare in Sicilia. | Und was machst du diesen Sommer? – Ich habe vor, nach Sizilien zu fahren.`,
e:`m|Du willst eine spannende Geschichte beginnen.|Ciao, come stai?;*Sai cosa mi è successo?;Che ne dici?
m|Deine Freundin erzählt etwas Überraschendes. Du reagierst:|Basta così.;*Ma dai! Davvero?;Non direi.
m|Du willst wissen, wie es weiterging.|*E poi?;E prima?;E allora no.
m|«Ho intenzione di …» bedeutet …|Ich habe Lust auf …;*Ich habe vor, …;Ich erinnere mich an …
f|A un certo ___, è arrivata la polizia. (Moment)|punto
f|All'___ ha cominciato a piovere. (plötzlich)|improvviso
f|Alla ___ siamo tornati a casa. (am Ende)|fine
f|Non ci ___! (Ich glaube es nicht)|credo
f|Che ___! Hai perso il treno? (Pech)|sfortuna
f|Se tutto ___ bene, a luglio vado in Puglia. (geht)|va
p|Ordne zu|Ma dai!=Echt jetzt?;Che fortuna!=So ein Glück!;Insomma …=Kurz gesagt …;E allora?=Und dann? / Na und?;Indovina!=Rate mal!
o|Ich kann es kaum erwarten, nach Rom zu fahren.|Non vedo l'ora di andare a Roma.
g|Erzählen|Ieri [mentre] (während) tornavo a casa, [all'improvviso] (plötzlich) ho visto un cane. Era tutto solo. [Alla] fine l'ho portato a casa!
d|Sai cosa mi è successo ieri?|Weisst du, was mir gestern passiert ist?`});

NEW.push({id:'b1-x-rec',k:'a',t:'Sich beschweren & höflich kritisieren',s:'Vorrei fare un reclamo. – Forse sarebbe meglio se …',
r:`<h3>Eine Beschwerde vorbringen</h3>${tb('Schritt|Ausdrücke','einleiten|Mi scusi, vorrei fare un reclamo. · Purtroppo c\'è un problema con … · Non sono soddisfatto/a di …','Problem beschreiben|La camera è sporca / rumorosa. · Il prodotto è difettoso / non funziona. · Ho ordinato … ma ho ricevuto …','Lösung verlangen|Vorrei un rimborso. · Vorrei cambiare il prodotto. · Vorrei parlare con il responsabile. · Potrebbe …?','Nachdruck|Mi aspetto che il problema venga risolto. (+ Congiuntivo)')}
<h3>Höflich kritisieren</h3>${tb('Ausdruck|Wirkung','Forse sarebbe meglio se …|Vorschlag statt Vorwurf (+ Cong. imperfetto)','Non so se hai notato che …|weicher Einstieg','Mi permetto di farLe notare che …|sehr höflich, formell','Capisco, però …|Verständnis zeigen','Non è colpa Sua, ma …|entschärft','Mi rendo conto che …, ma …|ich sehe ein, dass …')}`,
w:`<h3>Dialog</h3><p>An der Hotelrezeption.</p><div class="box ach"><b>Kultur</b><ul><li>Freundlich bleiben bringt in Italien viel weiter als Druck – mit Condizionale und «per favore» wirkt eine Beschwerde wie eine Bitte.</li><li>Wenn es nicht weitergeht: nach <b>il responsabile</b> (der zuständigen Person) fragen.</li><li>Im Restaurant und Hotel kann man ein Problem direkt ansprechen – das wird erwartet.</li></ul></div>`,
x:`Buongiorno, purtroppo c'è un problema con la camera. | Guten Tag, leider gibt es ein Problem mit dem Zimmer.
Mi dica. | Bitte, erzählen Sie.
L'aria condizionata non funziona e la camera è molto rumorosa. | Die Klimaanlage funktioniert nicht und das Zimmer ist sehr laut.
Mi dispiace molto. Le possiamo dare un'altra camera. | Das tut mir sehr leid. Wir können Ihnen ein anderes Zimmer geben.
Sarebbe perfetto, grazie. Non è colpa Sua, naturalmente. | Das wäre perfekt, danke. Es ist natürlich nicht Ihre Schuld.`,
e:`m|Du willst eine Beschwerde einleiten.|Voglio i miei soldi!;*Mi scusi, vorrei fare un reclamo.;Lei ha sbagliato tutto!
m|Das Gerät ist kaputt.|Il prodotto è rumoroso.;*Il prodotto è difettoso.;Il prodotto è soddisfatto.
m|Du willst dein Geld zurück.|Vorrei un regalo.;*Vorrei un rimborso.;Vorrei un reclamo.
m|Du kritisierst einen Kollegen höflich.|Hai sbagliato tutto!;*Forse sarebbe meglio se lo facessimo così.;Non capisci niente.
f|Non sono ___ del servizio. (zufrieden – Mann)|soddisfatto
f|La camera è troppo ___. (laut)|rumorosa
f|Vorrei parlare con il ___. (Verantwortliche)|responsabile
f|Forse sarebbe meglio se ___ (partire, noi) prima.|partissimo
f|Non è ___ Sua, ma … (Schuld)|colpa
f|Mi ___ conto che è difficile, ma … (ich sehe ein)|rendo
p|Ordne zu|reclamo=Beschwerde;rimborso=Rückerstattung;difettoso=fehlerhaft;sporco=schmutzig;responsabile=Verantwortliche(r)
o|Ich bin nicht zufrieden.|Non sono soddisfatto.
g|Beschwerde|– Buonasera, [purtroppo] c'è un problema: ho ordinato la pasta, ma ho [ricevuto] la pizza. – Mi [dispiace], la cambio subito.
d|Vorrei parlare con il responsabile, per favore.|Ich möchte bitte mit dem Verantwortlichen sprechen.`});

/* ===== B1: Ergänzungen bestehender Themen ===== */
MORER['b1-ipo']=`<h3>Typ 3 genauer: die verpasste Chance</h3><p><b>se + Congiuntivo trapassato</b> (avessi/fossi + Partizip), Hauptsatz <b>Condizionale passato</b> (avrei/sarei + Partizip): <i>Se avessi saputo, sarei venuto.</i></p><p><b>Mischform</b> – Bedingung in der Vergangenheit, Folge jetzt: <i>Se avessi studiato di più, ora parlerei meglio.</i></p>`;
MORE['b1-ipo']=`f|Se ___ (sapere, io), sarei venuto.|avessi saputo
f|Se fossimo partiti prima, non ___ (perdere) il treno.|avremmo perso
f|Se tu mi ___ (chiamare), ti avrei aiutato.|avessi chiamato
f|Se ___ (studiare, io) di più, ora parlerei meglio. (Mischform)|avessi studiato
x|Se avrei saputo, sarei venuto.|Se avessi saputo, sarei venuto.|Nach se nie Condizionale.
u|Mach einen irrealen Satz (Typ 2)|Se ho tempo, vengo.|se avessi tempo verrei
u|Setze in die Vergangenheit (Typ 3)|Se avessi tempo, verrei.|se avessi avuto tempo sarei venuto/se avessi avuto tempo sarei venuta
p|Ordne die Satzhälften zu|Se piove=resto a casa;Se piovesse=resterei a casa;Se fosse piovuto=sarei rimasto a casa;Se hai fame=mangia qualcosa!;Magari=fosse vero!
g|Träume|Se [vincessi] (vincere) alla lotteria, [comprerei] (comprare) una casa a Firenze e [viaggerei] (viaggiare) per il mondo.
d|Se l'avessi saputo, sarei venuta.|Wenn ich es gewusst hätte, wäre ich gekommen.`;
MORE['b1-cong']=`x|Spero che tu stai bene.|Spero che tu stia bene.|spero che → Congiuntivo.
u|Beginne mit «Penso che …»|Marco ha ragione.|penso che marco abbia ragione
p|Ordne die Congiuntivo-Formen zu|essere=sia;avere=abbia;andare=vada;fare=faccia;sapere=sappia
g|Wünsche|Voglio che tu [venga] (venire) alla festa e spero che [porti] (portare) anche Marco. È importante che [arriviate] (arrivare) presto.
d|Spero che vada tutto bene.|Ich hoffe, dass alles gut geht.`;

LV[2].desc='Meinungen, Wünsche, Bedingungen und Erzählungen: alle Formen des Congiuntivo, Bedingungssätze, indirekte Rede, Passiv, Passato remoto, Satzverkürzungen – und Italienisch für Diskussionen, Telefon und E-Mails.';
