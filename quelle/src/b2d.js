/* ===== B2: Alltag & Beruf ===== */
NEW.push({id:'b2-x-arg',k:'a',t:'Argumentieren & debattieren',s:'Sono convinto che … · Non sono del tutto d\'accordo … · Ammettiamo pure che …',
r:`<h3>Position beziehen</h3>
${tb('Absicht|Redemittel','Meinung (stark)|<b>Sono convinto/a che</b> + Cong. · <b>Ritengo che</b> + Cong. · <b>A mio avviso</b> + Ind.','Meinung (vorsichtig)|<b>Ho l\'impressione che</b> … · <b>Mi pare che</b> … · <b>Tenderei a pensare che</b> …','Argument einführen|<b>Il punto è che</b> … · <b>Basti pensare a</b> … · <b>Lo dimostra il fatto che</b> …','Beispiel|<b>Prendiamo il caso di</b> … · <b>Pensiamo per esempio a</b> …')}
<h3>Reagieren</h3>
${tb('Absicht|Redemittel','voll zustimmen|<b>Sono pienamente d\'accordo.</b> · <b>Hai perfettamente ragione.</b>','teilweise zustimmen|<b>Fino a un certo punto sì, però</b> … · <b>Hai ragione, ma bisogna considerare che</b> …','höflich widersprechen|<b>Non sono del tutto d\'accordo.</b> · <b>Capisco il tuo punto di vista, però</b> …','stark widersprechen|<b>Non sono affatto d\'accordo.</b> · <b>Questo non è vero.</b>','einräumen|<b>Ammettiamo pure che</b> … · <b>È vero che</b> …, <b>ma</b> …','Kompromiss|<b>Potremmo trovare una via di mezzo.</b> · <b>Che ne dici se</b> …?')}
<h3>Gesprächsführung</h3><p><b>Ums Wort bitten:</b> <i>Posso dire una cosa? · Scusa se ti interrompo, …</i> · <b>Das Wort behalten:</b> <i>Lasciami finire, per favore.</i> · <b>Nachfragen:</b> <i>Cosa intendi esattamente con …?</i> · <b>Zusammenfassen:</b> <i>Se ho capito bene, tu sostieni che …</i></p>`,
w:`<h3>Dialog: Smart Working – sì o no?</h3><p><b>Giulia:</b> <i>Secondo me lo smart working è il futuro. Si risparmia tempo e si inquina meno.</i><br><b>Paolo:</b> <i>Capisco il tuo punto di vista, però non sono del tutto d\'accordo. Il contatto con i colleghi è fondamentale.</i><br><b>Giulia:</b> <i>Ammettiamo pure che sia così: non basterebbero due giorni in ufficio?</i><br><b>Paolo:</b> <i>Fino a un certo punto sì. Potremmo trovare una via di mezzo.</i></p>
<h3>Kultur</h3><p>Italienische Diskussionen wirken für Deutschsprachige oft <b>lebhaft und laut</b> – Unterbrechen ist häufiger und meist nicht unhöflich gemeint. Wichtig ist, mit Leidenschaft und Argumenten dabei zu sein. Ein freundliches <i>Scusa se ti interrompo</i> öffnet fast jede Tür.</p>`,
x:`Sono convinta che sia la scelta giusta. | Ich bin überzeugt, dass es die richtige Wahl ist.
Non sono del tutto d'accordo con te. | Ich bin nicht ganz mit dir einverstanden.
Capisco il tuo punto di vista, però vedo le cose diversamente. | Ich verstehe deinen Standpunkt, aber ich sehe es anders.
Ammettiamo pure che tu abbia ragione. | Nehmen wir einmal an, du hast recht.
Potremmo trovare una via di mezzo. | Wir könnten einen Mittelweg finden.
Scusa se ti interrompo, posso dire una cosa? | Entschuldige, dass ich dich unterbreche, darf ich etwas sagen?`,
e:`f|Sono convinto che questa ___ (essere) la soluzione migliore.|sia
f|Ritengo che il governo ___ (dovere) intervenire.|debba
f|A mio ___, è un errore. (Meinung)|avviso/parere
f|Non sono ___ d'accordo. (überhaupt nicht)|affatto
f|Non sono del ___ d'accordo. (nicht ganz)|tutto
f|Ammettiamo pure che tu ___ (avere) ragione.|abbia
f|Capisco il tuo punto di ___, però …|vista
f|Lasciami ___, per favore! (ausreden)|finire
f|Potremmo trovare una via di ___. (Mittelweg)|mezzo
f|Se ho capito ___, tu sostieni che …|bene
m|Welche Formulierung ist ein höflicher Widerspruch?|Non è vero niente!;*Capisco il tuo punto di vista, però …;Hai perfettamente ragione.|Erst Verständnis, dann Einwand.
m|«A mio avviso» + …|Congiuntivo;*Indikativ;Infinitiv|Wie «secondo me»: Indikativ.
m|«Ritengo che» + …|Indikativ;*Congiuntivo;Condizionale|Meinungsverb → Congiuntivo.
x|Sono convinto che è vero.|Sono convinto che sia vero.|essere convinto che + Congiuntivo.
u|Formuliere vorsichtiger.|Sbagli completamente!|Non sono del tutto d'accordo con te./Capisco il tuo punto di vista, però non sono d'accordo.
t|Ich bin überhaupt nicht einverstanden.|non sono affatto d'accordo/non sono per niente d'accordo`});

NEW.push({id:'b2-x-lav',k:'a',t:'Bewerbung & Vorstellungsgespräch',s:'Curriculum, lettera di presentazione, colloquio di lavoro',
r:`<h3>Lettera di presentazione (Motivationsschreiben)</h3>
${tb('Teil|Redemittel','Anrede|<b>Gentile</b> Dott.ssa Rossi, · <b>Spettabile</b> Ditta,','Bezug|<b>Con riferimento all\'annuncio</b> pubblicato su … · <b>Vorrei candidarmi per la posizione di</b> …','Profil|<b>Sono laureata in</b> … · <b>Ho maturato</b> cinque anni <b>di esperienza nel settore</b> … · <b>Ho buone conoscenze di</b> …','Motivation|<b>Sono particolarmente interessata a</b> … · <b>Mi piacerebbe contribuire a</b> …','Schluss|<b>Resto a disposizione per un colloquio.</b> · <b>In attesa di un Suo cortese riscontro</b>, …','Gruss|<b>Cordiali saluti</b> · <b>Distinti saluti</b>')}
<h3>Colloquio di lavoro (Vorstellungsgespräch)</h3>
${tb('Typische Frage|Mögliche Antwort','<b>Mi parli di Lei.</b>|Sono svizzera, ho studiato economia e da tre anni lavoro come …','<b>Perché vuole lavorare da noi?</b>|Apprezzo molto la vostra azienda perché …','<b>Quali sono i Suoi punti di forza?</b>|Sono una persona affidabile, precisa e …','<b>E i Suoi punti deboli?</b>|A volte sono troppo perfezionista, ma sto imparando a …','<b>Dove si vede tra cinque anni?</b>|Mi piacerebbe crescere professionalmente e …','<b>Ha domande?</b>|Sì, vorrei sapere come è organizzato il team.')}
<h3>Wichtige Wörter</h3><p>il <b>curriculum</b> (CV) · l\'<b>annuncio</b> (Inserat) · la <b>candidatura</b> (Bewerbung) · il <b>colloquio</b> (Gespräch) · lo <b>stipendio</b> (Lohn) · il <b>contratto a tempo determinato / indeterminato</b> (befristet / unbefristet) · il <b>periodo di prova</b> (Probezeit) · le <b>ferie</b> (Ferien) · la <b>laurea</b> (Hochschulabschluss)</p>`,
w:`<h3>Dialog: im Vorstellungsgespräch</h3><p><b>Selezionatrice:</b> <i>Buongiorno, si accomodi. Mi parli un po\' di Lei.</i><br><b>Candidato:</b> <i>Buongiorno. Mi chiamo Lukas, sono laureato in informatica e ho maturato quattro anni di esperienza come sviluppatore.</i><br><b>Selezionatrice:</b> <i>Perché vorrebbe lavorare da noi?</i><br><b>Candidato:</b> <i>Apprezzo molto i vostri progetti internazionali e mi piacerebbe contribuire al loro sviluppo.</i></p>
<h3>Kultur</h3><p>Im italienischen Berufsleben sind <b>Titel</b> wichtig: <i>Dottore / Dottoressa</i> für alle mit Hochschulabschluss, <i>Ingegnere, Avvocato, Architetto</i>. Im Gespräch bleibt man beim <b>Lei</b>, bis das Gegenüber das Du anbietet. Ein Lebenslauf enthält oft ein Foto und den Satz zur Datenschutzerklärung (<i>Autorizzo il trattamento dei miei dati personali …</i>).</p>`,
x:`Vorrei candidarmi per la posizione di assistente. | Ich möchte mich für die Stelle als Assistent bewerben.
Ho maturato cinque anni di esperienza nel settore. | Ich habe fünf Jahre Erfahrung in der Branche gesammelt.
Resto a disposizione per un colloquio. | Für ein Gespräch stehe ich gerne zur Verfügung.
Quali sono i Suoi punti di forza? | Was sind Ihre Stärken?
Mi piacerebbe crescere professionalmente. | Ich würde mich gern beruflich weiterentwickeln.`,
e:`f|Con riferimento all'___ pubblicato sul vostro sito, … (Inserat)|annuncio
f|Vorrei ___ per la posizione di segretaria. (mich bewerben)|candidarmi
f|Ho ___ tre anni di esperienza. (gesammelt)|maturato
f|Sono ___ in economia. (habe einen Abschluss)|laureato/laureata
f|Resto a ___ per un colloquio.|disposizione
f|In attesa di un Suo cortese ___, porgo cordiali saluti.|riscontro
f|Quali sono i Suoi punti di ___? (Stärken)|forza
f|È un contratto a tempo ___. (unbefristet)|indeterminato
f|Durante il periodo di ___ … (Probezeit)|prova
f|Mi ___ di Lei. (Erzählen Sie mir)|parli
m|Welche Anrede passt für eine Firma?|Caro signore,;*Spettabile Ditta,;Ciao a tutti,|Spettabile (Spett.le) für Firmen.
m|«lo stipendio» ist …|das Stipendium;*der Lohn;die Bewerbung|Falscher Freund.
m|Wie spricht man eine Ärztin oder Akademikerin an?|Signorina;*Dottoressa;Madama|Titel sind wichtig.
x|Ti ringrazio per la Sua attenzione.|La ringrazio per la Sua attenzione.|Lei-Form konsequent.
u|Formuliere formell (Lei).|Dimmi qualcosa di te.|Mi parli di Lei./Mi dica qualcosa di Lei.
t|Ich stehe für ein Gespräch zur Verfügung.|resto a disposizione per un colloquio/sono a disposizione per un colloquio`});

NEW.push({id:'b2-x-pres',k:'a',t:'Präsentieren & Vorträge',s:'Oggi vi parlerò di … · Passiamo ora a … · Riassumendo …',
r:`<h3>Aufbau eines Vortrags</h3>
${tb('Teil|Redemittel','Begrüssung|<b>Buongiorno a tutti e grazie per essere qui.</b>','Thema|<b>Oggi vi parlerò di</b> … · <b>Lo scopo di questa presentazione è</b> …','Gliederung|<b>La presentazione si articola in tre parti.</b> · <b>In primo luogo</b> … <b>poi</b> … <b>infine</b> …','Überleitung|<b>Passiamo ora a</b> … · <b>Questo mi porta al punto successivo.</b> · <b>Vorrei soffermarmi su</b> …','Grafik zeigen|<b>Come potete vedere in questo grafico</b> … · <b>Dal grafico emerge che</b> …','Hervorheben|<b>Vorrei sottolineare che</b> … · <b>Il dato più interessante è</b> …','Zusammenfassen|<b>Riassumendo</b> … · <b>Per concludere</b> …','Fragen|<b>Grazie per l\'attenzione. Ci sono domande?</b>')}
<h3>Auf Fragen reagieren</h3><p><i>Grazie per la domanda.</i> · <i>È un\'ottima domanda.</i> · <i>Se ho capito bene, Lei chiede se …</i> · <i>Non ho il dato preciso, ma posso verificarlo e farglielo sapere.</i> · <i>Ne parleremo più avanti.</i></p>
<h3>Zahlen und Grafiken</h3><p><b>aumentare / crescere</b> (steigen) · <b>diminuire / calare</b> (sinken) · <b>rimanere stabile</b> · <b>raddoppiare</b> (sich verdoppeln) · <b>il 30 per cento</b> · <b>la metà / un terzo / un quarto</b> · <b>rispetto all\'anno scorso</b> (im Vergleich zum Vorjahr)</p>`,
w:`<h3>Beispiel: Einleitung eines Vortrags</h3><p><i>Buongiorno a tutti e grazie per essere qui. Oggi vi parlerò del turismo sostenibile in Toscana. La presentazione si articola in tre parti: in primo luogo vedremo la situazione attuale, poi analizzeremo i problemi principali e infine presenterò alcune proposte concrete.</i></p>
<h3>Tipps</h3><p>Italienische Vorträge beginnen oft mit einer <b>persönlichen Note</b> oder einer kleinen Geschichte. <b>Gestik</b> ist erlaubt und sogar erwünscht. Sprich langsam, schau ins Publikum und kündige jeden neuen Teil mit einer Überleitung an – das gibt dir auch Zeit zum Atmen.</p>`,
x:`Oggi vi parlerò del turismo sostenibile. | Heute spreche ich zu Ihnen über nachhaltigen Tourismus.
La presentazione si articola in tre parti. | Die Präsentation gliedert sich in drei Teile.
Passiamo ora al secondo punto. | Kommen wir nun zum zweiten Punkt.
Come potete vedere in questo grafico, le vendite sono aumentate. | Wie Sie in dieser Grafik sehen, sind die Verkäufe gestiegen.
Grazie per l'attenzione. Ci sono domande? | Danke für die Aufmerksamkeit. Gibt es Fragen?`,
e:`f|Oggi vi ___ del nuovo progetto. (ich werde sprechen)|parlerò
f|La presentazione si ___ in tre parti.|articola
f|___ ora al secondo punto. (Kommen wir)|passiamo
f|Come potete ___ in questo grafico, …|vedere
f|Dal grafico ___ che le vendite sono aumentate. (geht hervor)|emerge
f|Vorrei ___ che il dato è molto positivo. (betonen)|sottolineare
f|Le vendite sono ___ del 20 per cento. (gestiegen)|aumentate/cresciute
f|I costi sono ___ della metà. (gesunken)|diminuiti/calati
f|___, possiamo dire che il progetto è un successo. (Zusammenfassend)|riassumendo/in sintesi/per concludere
f|Grazie per l'___. Ci sono domande?|attenzione
m|Wie leitest du zum nächsten Teil über?|Basta, finito.;*Questo mi porta al punto successivo.;Non so cosa dire.|Überleitung.
m|«raddoppiare» bedeutet …|halbieren;*sich verdoppeln;stabil bleiben|doppio = doppelt.
m|Du kennst die Antwort auf eine Frage nicht. Was sagst du?|Non lo so e basta.;*Non ho il dato preciso, ma posso verificarlo.;Domanda stupida.|Professionell reagieren.
x|Come potete vedere nel grafico, le vendite sono aumentato.|Come potete vedere nel grafico, le vendite sono aumentate.|aumentare mit essere → Angleichung.
u|Formuliere als Einleitung.|Thema: le energie rinnovabili|Oggi vi parlerò delle energie rinnovabili.
t|Danke, dass Sie hier sind.|grazie per essere qui/grazie di essere qui`});

NEW.push({id:'b2-x-news',k:'a',t:'Zeitung & Nachrichten verstehen',s:'Schlagzeilen, Nominalstil · sarebbe stato arrestato · secondo fonti …',
r:`<h3>Der Stil von Schlagzeilen</h3><ul><li><b>Ohne Artikel und Verben</b> (Nominalstil): <i>Maltempo al Nord: chiuse le scuole.</i></li><li><b>Presente</b> für Vergangenes: <i>Il governo approva la riforma.</i></li><li><b>Partizip</b> statt Passiv: <i>Arrestato il ladro del museo.</i></li><li><b>Doppelpunkt</b> statt Verb: <i>Sanità: nuovi fondi per gli ospedali.</i></li></ul>
<h3>Condizionale für unbestätigte Meldungen</h3><p>Journalisten verwenden den <b>Condizionale</b>, wenn eine Information <b>nicht bestätigt</b> ist – wie das deutsche «soll»:</p>
${tb('Form|Beispiel|Deutsch','Condizionale presente|Il ministro <b>sarebbe</b> malato.|Der Minister soll krank sein.','Condizionale passato|Il ladro <b>sarebbe fuggito</b> in Francia.|Der Dieb soll nach Frankreich geflüchtet sein.')}
<h3>Quellen und Distanz</h3><p><b>secondo</b> fonti ufficiali (laut offiziellen Quellen) · <b>stando a</b> quanto riferisce … (nach Angaben von) · <b>a quanto pare</b> (anscheinend) · <b>si apprende che</b> (wie zu erfahren war) · <b>il condizionale è d\'obbligo</b> (es gilt die Unschuldsvermutung)</p>
<h3>Häufige Wörter in Nachrichten</h3><p>il <b>governo</b> · il <b>Parlamento</b> · la <b>legge</b> · la <b>riforma</b> · lo <b>sciopero</b> (Streik) · il <b>sindaco</b> (Bürgermeister) · le <b>elezioni</b> · l\'<b>indagine</b> (Ermittlung) · la <b>crisi</b> · il <b>maltempo</b> (Unwetter) · <b>varare</b> (verabschieden) · <b>annunciare</b> · <b>smentire</b> (dementieren)</p>`,
w:`<h3>Beispiel: eine Kurzmeldung</h3><p><i><b>Firenze, rubato un dipinto agli Uffizi.</b> Un quadro del Seicento è stato rubato ieri sera dalla Galleria degli Uffizi. Secondo fonti della polizia, i ladri sarebbero entrati da una finestra del secondo piano. Le indagini sono in corso.</i></p>
<h3>So liest du Nachrichten</h3><p>Lies zuerst <b>Schlagzeile und ersten Satz</b> – dort stehen die W-Fragen (chi, che cosa, dove, quando). Achte auf den <b>Condizionale</b>: Er zeigt dir, was noch nicht sicher ist. Gute, kostenlose Quellen zum Üben sind Nachrichtenseiten mit «notizie in italiano facile» oder kurze Radionachrichten.</p>`,
x:`Il governo approva la riforma. | Die Regierung verabschiedet die Reform.
Il ministro sarebbe malato. | Der Minister soll krank sein.
Secondo fonti ufficiali, il ladro sarebbe fuggito in Francia. | Laut offiziellen Quellen soll der Dieb nach Frankreich geflüchtet sein.
Le indagini sono in corso. | Die Ermittlungen laufen.
A quanto pare, lo sciopero è stato annullato. | Anscheinend wurde der Streik abgesagt.`,
e:`f|Secondo alcune fonti, il presidente ___ (dimettersi) ieri. (soll zurückgetreten sein)|si sarebbe dimesso
f|L'attore ___ (essere) in vacanza in Sardegna. (soll sein)|sarebbe
f|I ladri ___ (entrare) da una finestra. (sollen eingedrungen sein)|sarebbero entrati
f|___ fonti ufficiali, … (laut)|secondo
f|A quanto ___, il treno è in ritardo. (anscheinend)|pare
f|Domani c'è lo ___ dei treni. (Streik)|sciopero
f|Il ___ di Firenze ha presentato il nuovo piano. (Bürgermeister)|sindaco
f|La polizia ha avviato un'___. (Ermittlung)|indagine
f|Il ministro ha ___ la notizia. (dementiert)|smentito
m|«Il ladro sarebbe fuggito» bedeutet …|Der Dieb würde fliehen.;*Der Dieb soll geflohen sein.;Der Dieb ist geflohen.|Condizionale passato = unbestätigt.
m|«Arrestato il ladro del museo» – welche Form fehlt?|das Partizip;*das Hilfsverb (è stato);das Nomen|Nominalstil.
m|«Il governo approva la riforma» – wann geschah es?|in der Zukunft;*vor kurzem (Vergangenheit);gerade jetzt immer|Schlagzeilen-Presente.
x|Secondo la polizia, il ladro è sicuramente fuggito in Francia, ma non è confermato.|Secondo la polizia, il ladro sarebbe fuggito in Francia, ma non è confermato.|Unbestätigt → Condizionale.
u|Formuliere als Schlagzeile (Nominalstil).|La polizia ha arrestato un ladro a Milano.|Milano, arrestato un ladro./Arrestato un ladro a Milano.
t|Laut der Zeitung soll der Bürgermeister krank sein.|secondo il giornale il sindaco sarebbe malato`});

NEW.push({id:'b2-x-form',k:'a',t:'Formelle Briefe & Anfragen',s:'Kündigung, Reklamation, Anfrage an Behörden – mit Fristen und Bezug',
r:`<h3>Aufbau eines formellen Briefs</h3>
${tb('Teil|Redemittel','Betreff|<b>Oggetto:</b> Disdetta del contratto n. 12345','Anrede|<b>Gentile</b> Signora / Signor …, · <b>Spett.le</b> Ufficio …,','Bezug|<b>In riferimento a</b> … · <b>Facendo seguito a</b> … (im Anschluss an) · <b>Con la presente</b> … (hiermit)','Anliegen|<b>Le scrivo per</b> … · <b>Vorrei richiedere</b> … · <b>Desidero comunicarLe che</b> …','Bitte|<b>La prego di</b> … · <b>Le sarei grata se potesse</b> … · <b>Chiedo cortesemente</b> …','Frist|<b>entro e non oltre</b> il 30 giugno (spätestens bis) · <b>entro 15 giorni</b>','Anhang|<b>In allegato trova</b> … · <b>Allego</b> copia della fattura.','Schluss|<b>Restando in attesa di un Suo riscontro</b>, … · <b>RingraziandoLa per l\'attenzione</b>, …','Gruss|<b>Distinti saluti</b> · <b>Cordiali saluti</b>')}
<h3>Typische Anliegen</h3>
${tb('Anliegen|Redemittel','Kündigung|<b>Con la presente comunico la disdetta</b> del contratto a partire dal …','Reklamation|<b>Mi vedo costretta a segnalare</b> che … · <b>Chiedo il rimborso</b> / <b>la sostituzione</b> …','Anfrage|<b>Vorrei ricevere informazioni</b> su … · <b>Potrebbe indicarmi</b> …','Termin verschieben|<b>Purtroppo non potrò essere presente</b> … · <b>Sarebbe possibile spostare</b> l\'appuntamento?','Entschuldigung|<b>Mi scuso per il ritardo</b> nella risposta.')}`,
w:`<h3>Beispiel: Reklamation</h3><p><i><b>Oggetto:</b> Reclamo ordine n. 4587<br>Gentili Signori,<br>con la presente mi vedo costretta a segnalare che il prodotto ricevuto il 12 marzo risulta danneggiato. In allegato trovate alcune foto. Vi chiedo cortesemente la sostituzione dell\'articolo entro e non oltre 15 giorni.<br>Restando in attesa di un Vostro riscontro, porgo distinti saluti.<br>Anna Meier</i></p>
<h3>Kultur</h3><p>Formelle italienische Briefe sind <b>länger und höflicher</b> als deutsche. Feste Formeln wie <i>Con la presente</i>, <i>porgo distinti saluti</i> und Gerundio-Schlüsse (<i>RingraziandoLa …</i>) sind normal und werden erwartet. <b>Lei/La/Le</b> wird in Briefen oft grossgeschrieben, auch angehängt: <i>ringraziarLa, comunicarLe</i>.</p>`,
x:`Con la presente comunico la disdetta del contratto. | Hiermit kündige ich den Vertrag.
In allegato trova copia della fattura. | Im Anhang finden Sie eine Kopie der Rechnung.
La prego di rispondere entro e non oltre il 30 giugno. | Ich bitte Sie, spätestens bis zum 30. Juni zu antworten.
Mi vedo costretta a segnalare un problema. | Ich sehe mich gezwungen, ein Problem zu melden.
Restando in attesa di un Suo riscontro, porgo distinti saluti. | In Erwartung Ihrer Antwort verbleibe ich mit freundlichen Grüssen.`,
e:`f|___: Richiesta di informazioni (Betreff)|oggetto
f|Con la ___ comunico la disdetta del contratto. (hiermit)|presente
f|In ___ trova la fattura. (Anhang)|allegato
f|La ___ di rispondere al più presto. (Ich bitte Sie)|prego
f|Le sarei grata se ___ (potere) inviarmi il modulo.|potesse
f|Entro e non ___ il 15 maggio. (spätestens)|oltre
f|Mi vedo ___ a segnalare un problema. (gezwungen)|costretto/costretta
f|Chiedo il ___ dell'importo pagato. (Rückerstattung)|rimborso
f|Mi ___ per il ritardo nella risposta. (entschuldige mich)|scuso
f|Restando in attesa di un Suo ___, porgo distinti saluti.|riscontro
m|Was bedeutet «disdetta»?|Bestellung;*Kündigung;Rechnung|disdire = kündigen, absagen.
m|Welcher Schluss ist formell?|Un abbraccio!;*Distinti saluti;Ciao, a presto!|Formelle Grussformel.
m|«Facendo seguito alla nostra telefonata» bedeutet …|Nach unserem Streit;*Im Anschluss an unser Telefonat;Ohne unser Telefonat|fare seguito a = sich beziehen auf.
x|Le sarei grata se può inviarmi il modulo.|Le sarei grata se potesse inviarmi il modulo.|sarei grata se + Congiuntivo imperfetto.
u|Formuliere formell.|Mandami il modulo!|Potrebbe inviarmi il modulo?/Le chiedo cortesemente di inviarmi il modulo./La prego di inviarmi il modulo.
t|Im Anhang finden Sie meinen Lebenslauf.|in allegato trova il mio curriculum/in allegato trova il mio curriculum vitae`});
