/* ===== Niveau B2 ===== */
LV.push({id:'b2',name:'B2',title:'Fortgeschritten',bg:'linear-gradient(120deg,#f6ecd2,#fbf4e3)',fg:'#2b2416',desc:'Feinheiten und Stil: verpasste Möglichkeiten, Vermutungen, Zeitenfolge, formelle Sprache und Argumentieren auf hohem Niveau.',topics:[]});
NEW.push({id:'b2-ipo3',t:'Bedingungssätze vertieft: Typ 3 & Mischformen',s:'Se l\'avessi saputo, sarei venuto. · Se avessi studiato, ora avrei un buon lavoro.',
r:`<h3>Typ 3: die irreale Vergangenheit</h3><p>Typ 3 spricht über etwas, das <b>nicht passiert ist</b> – und darüber, was dann gewesen wäre. Beide Teile liegen in der Vergangenheit und können nicht mehr geändert werden.</p>
${tb('se + …|Hauptsatz|Beispiel','<b>Congiuntivo trapassato</b>|<b>Condizionale passato</b>|Se <b>avessi saputo</b>, <b>sarei venuta</b>.')}
<h3>Bildung der beiden Zeiten</h3><p><b>Congiuntivo trapassato</b> = avessi / fossi (Congiuntivo imperfetto von avere/essere) + Partizip.</p>
${conjT(['parlare','andare'],'congtrap')}
<p><b>Condizionale passato</b> = avrei / sarei (Condizionale von avere/essere) + Partizip.</p>
${conjT(['parlare','andare'],'condp')}
<p>Das Hilfsverb ist dasselbe wie im Passato prossimo; mit essere passt sich das Partizip an: <i>Se Anna fosse partit<b>a</b> prima, sarebbe arrivat<b>a</b> in tempo.</i></p>
<h3>Mischformen</h3><p>Oft liegen Bedingung und Folge in <b>verschiedenen Zeiten</b>. Dann kombinierst du:</p>
${tb('Typ|se + …|Hauptsatz|Beispiel','<b>Vergangenheit → jetzt</b>|Congiuntivo <b>trapassato</b>|Condizionale <b>presente</b>|Se <b>avessi studiato</b> medicina, ora <b>sarei</b> medico.','<b>immer gültig → Vergangenheit</b>|Congiuntivo <b>imperfetto</b>|Condizionale <b>passato</b>|Se <b>fossi</b> più coraggioso, gli <b>avrei detto</b> la verità.')}
${tip('Frag dich bei jedem Satzteil einzeln: <b>Wann</b> gilt das? Die Bedingung bestimmt die Form nach «se», die Folge die Form im Hauptsatz. Zeitwörter wie <i>ora, oggi, adesso</i> zeigen auf den Condizionale presente; <i>ieri, allora, quella volta</i> auf den Condizionale passato.')}
<h3>Andere Wege, eine Bedingung auszudrücken</h3>
${tb('Form|Beispiel|Bedeutung','<b>Gerundio</b>|<b>Partendo</b> prima, saresti arrivato in tempo.|Wenn du früher losgefahren wärst …','<b>qualora / nel caso in cui</b> + Congiuntivo|<b>Qualora</b> ci fossero problemi, mi chiami.|Falls es Probleme geben sollte …','<b>a condizione che / purché</b> + Congiuntivo|Vengo, <b>purché</b> tu mi accompagni.|… vorausgesetzt, dass …','<b>senza</b> + Nomen / Infinitiv|<b>Senza</b> il tuo aiuto, non ce l\'avrei fatta.|Ohne deine Hilfe hätte ich es nicht geschafft.','<b>altrimenti / se no</b>|Sbrigati, <b>altrimenti</b> perdiamo il treno.|… sonst …')}
${ach('<ul><li><b>Nie Condizionale nach «se»</b> in der Bedingung: falsch «Se avrei saputo …» – richtig <i>Se avessi saputo …</i></li><li><b>Umgangssprache:</b> Im Gespräch hörst du oft zweimal Imperfetto: <i>Se lo sapevo, venivo.</i> Das ist sehr verbreitet, gilt aber in Texten und Prüfungen als falsch.</li><li><b>«se» = «ob»</b> ist keine Bedingung – dort darf ein Condizionale stehen: <i>Mi chiedo se sarebbe venuto.</i></li><li>Bei <b>Modalverben</b> im Condizionale passato: <i>Avrei dovuto</i> (ich hätte sollen), <i>avrei potuto</i> (ich hätte können), <i>avrei voluto</i> (ich hätte wollen).</li></ul>')}`,
w:`<h3>Wann brauchst du Typ 3 und die Mischformen?</h3><ul><li><b>Bedauern:</b> <i>Se fossi partita prima, non avrei perso il treno.</i></li><li><b>Vorwürfe und Ratschläge im Nachhinein:</b> <i>Se mi avessi ascoltato, non saresti in questa situazione.</i></li><li><b>Erleichterung:</b> <i>Se non ci fossi stato tu, non ce l'avrei fatta.</i></li><li><b>Gedankenspiele über die Vergangenheit</b>, z. B. in Geschichte oder Biografien: <i>Se Colombo non fosse partito, …</i></li><li><b>Folgen bis heute</b> (Mischform): <i>Se non avessi imparato l'italiano, non vivrei a Firenze.</i></li></ul>
<p class="sp-sig"><b>Signalwörter:</b> ieri · allora · quella volta · prima (für die Vergangenheit) – ora · oggi · adesso · ancora (für die Gegenwart)</p>
${tip('Typ 3 ist der «Hätte-wäre-Satz» des Deutschen: «Wenn ich es <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>.» Jedes «hätte/wäre + Partizip» im Deutschen ist ein Hinweis auf Congiuntivo trapassato bzw. Condizionale passato.')}`,
x:`Se l'avessi saputo, sarei venuta. | Wenn ich es gewusst hätte, wäre ich gekommen.
Se fossimo partiti prima, non avremmo perso il treno. | Wenn wir früher losgefahren wären, hätten wir den Zug nicht verpasst.
Se avessi studiato medicina, ora sarei medico. | Wenn ich Medizin studiert hätte, wäre ich jetzt Arzt.
Se fossi più coraggioso, gli avrei detto la verità. | Wenn ich mutiger wäre, hätte ich ihm die Wahrheit gesagt.
Senza il tuo aiuto, non ce l'avrei fatta. | Ohne deine Hilfe hätte ich es nicht geschafft.
Avrei dovuto ascoltarti. | Ich hätte auf dich hören sollen.`,
e:`c|avere|congtrap
c|fare|condp
c|andare|condp
f|Se ___ (sapere, io) la verità, ti avrei aiutato.|avessi saputo
f|Se fossimo partiti prima, non ___ (perdere, noi) il treno.|avremmo perso
f|Se tu mi ___ (ascoltare), non avresti sbagliato.|avessi ascoltato
f|Se Anna ___ (venire) alla festa, si sarebbe divertita.|fosse venuta
f|Se avessi studiato di più, ___ (passare, io) l'esame.|avrei passato
f|Se non ___ (piovere), saremmo andati al mare.|avesse piovuto/fosse piovuto
f|Se avessi accettato quel lavoro, ora ___ (vivere, io) a Milano.|vivrei|Mischform: Folge gilt jetzt → Condizionale presente.
f|Se ___ (essere, lui) meno timido, l'avrebbe invitata a cena.|fosse|Mischform: Eigenschaft gilt immer → Congiuntivo imperfetto.
f|Se ieri ___ (andare, tu) a letto prima, oggi non saresti così stanco.|fossi andato/fossi andata
f|Se fossero arrivati in tempo, ___ (vedere, loro) l'inizio del film.|avrebbero visto
f|Lo ___ (fare, io) volentieri, ma nessuno me l'ha chiesto.|avrei fatto
f|Non sapevo che fosse il tuo compleanno, altrimenti ti ___ (comprare) un regalo.|avrei comprato
f|___ (dovere, tu) dirmelo prima! (Du hättest es mir früher sagen sollen!)|avresti dovuto
f|___ ci fossero problemi, mi chiami pure. (Falls)|qualora/nel caso in cui
m|«Wenn ich es gewusst hätte, wäre ich gekommen.»|Se l'avrei saputo, sarei venuto.;*Se l'avessi saputo, sarei venuto.;Se l'avessi saputo, verrei.|Typ 3: Congiuntivo trapassato + Condizionale passato.
m|«Se avessi studiato medicina, ora ___ medico.»|sarei stato;*sarei;fossi|«ora» → Folge in der Gegenwart: Condizionale presente.
m|Welcher Satz ist umgangssprachlich, aber in Texten falsch?|Se l'avessi saputo, sarei venuto.;*Se lo sapevo, venivo.;Se lo so, vengo.|Doppeltes Imperfetto nur im lockeren Gespräch.
m|«Avrei potuto aiutarti» bedeutet …|Ich konnte dir helfen.;*Ich hätte dir helfen können.;Ich werde dir helfen können.|Condizionale passato von potere.
x|Se avrei avuto tempo, sarei venuto.|Se avessi avuto tempo, sarei venuto.|Nach se nie Condizionale.
x|Se fossi partita prima, non avrei perso il treno ieri e oggi sarei stata a Roma.|Se fossi partita prima, non avrei perso il treno ieri e oggi sarei a Roma.|«oggi» → Condizionale presente.
u|Bilde einen Bedingungssatz Typ 3.|Non sono venuto perché non lo sapevo. (se + saperlo)|Se l'avessi saputo, sarei venuto./Se lo avessi saputo, sarei venuto.
u|Bilde eine Mischform (Vergangenheit → jetzt).|Non ho imparato l'inglese, quindi ora non lavoro a Londra.|Se avessi imparato l'inglese, ora lavorerei a Londra.
t|Wenn wir mehr Zeit gehabt hätten, hätten wir Siena besucht.|se avessimo avuto più tempo avremmo visitato siena
t|Ich hätte anrufen sollen.|avrei dovuto chiamare/avrei dovuto telefonare`});
MORER['b2-ipo3']='';
NEW.push({id:'b2-futant',t:'Futuro anteriore & Vermutungen',s:'Quando avrò finito, ti chiamo. · Sarà stanco. · Avrà perso il treno.',
r:`<h3>Bildung</h3><p>Das <b>Futuro anteriore</b> (vollendete Zukunft) besteht aus dem <b>Futuro von avere oder essere</b> + <b>Partizip</b> – wie das deutsche «ich werde gemacht haben».</p>
${conjT(['parlare','andare'],'futant')}
<p>Das Hilfsverb ist dasselbe wie im Passato prossimo; mit essere passt sich das Partizip an: <i>Anna sarà già partit<b>a</b>.</i></p>
<h3>Die zwei Gebrauchsweisen</h3>
${tb('Gebrauch|Bedeutung|Beispiel','<b>1. Vorzeitigkeit in der Zukunft</b>|etwas ist abgeschlossen, bevor etwas anderes in der Zukunft passiert|<b>Quando avrò finito</b>, ti chiamerò.','<b>2. Vermutung über Vergangenes</b>|«wohl, wahrscheinlich» + Vergangenheit|<b>Avrà perso</b> il treno. (Er hat wohl den Zug verpasst.)')}
<h3>Vermutungen: Gegenwart oder Vergangenheit?</h3>
${tb('Vermutung über …|Zeitform|Beispiel|Deutsch','die <b>Gegenwart</b>|<b>Futuro semplice</b>|Dov\'è Marco? – <b>Sarà</b> a casa.|Er wird wohl zu Hause sein.','die <b>Vergangenheit</b>|<b>Futuro anteriore</b>|Perché non è venuto? – <b>Avrà avuto</b> da fare.|Er hatte wohl zu tun.')}
${tip('Merksatz: <b>Futuro = «wohl» + jetzt</b>, <b>Futuro anteriore = «wohl» + vorher</b>. Statt der Vermutungsform kannst du auch <i>forse, probabilmente</i> oder <i>dovere</i> verwenden: <i>Forse ha perso il treno. Deve aver perso il treno.</i>')}
<h3>Konjunktionen der Zeit</h3><p>Nach <b>quando, dopo che, (non) appena, finché non, una volta che</b> steht für eine zukünftige, vorher abgeschlossene Handlung das Futuro anteriore. Der Hauptsatz steht im Futuro oder Presente:</p>
${tb('Nebensatz (zuerst)|Hauptsatz (danach)','<b>Appena sarò arrivata</b>, …|… ti scriverò.','<b>Dopo che avremo mangiato</b>, …|… usciamo.','<b>Una volta che avrai capito</b> la regola, …|… sarà facile.')}
${ach('<ul><li><b>Umgangssprache:</b> Im Gespräch wird die Vorzeitigkeit oft mit dem Futuro semplice oder Presente ausgedrückt: <i>Quando finisco, ti chiamo.</i> – korrekt, aber weniger präzise.</li><li><b>Nach «se»</b> in realen Bedingungen ist das Futuro anteriore möglich (<i>Se avrai finito …</i>), meist sagt man aber einfach <i>Se hai finito …</i></li><li><b>Vermutung mit «dovere»:</b> <i>Deve essere stanco</i> (Gegenwart) – <i>Deve essere stato stanco / Deve aver lavorato tanto</i> (Vergangenheit).</li><li><b>Fragen als Vermutung</b> (Ich frage mich …): <i>Che ore saranno? Chi avrà chiamato?</i></li></ul>')}`,
w:`<h3>Wann brauchst du das?</h3><ul><li><b>Pläne mit Reihenfolge:</b> <i>Quando avrò finito l'università, viaggerò per un anno.</i></li><li><b>Fristen und Termine:</b> <i>Entro venerdì avremo consegnato il progetto.</i> (Bis Freitag werden wir das Projekt abgegeben haben.)</li><li><b>Vermuten, warum etwas passiert ist:</b> <i>Non risponde al telefono – sarà uscita / avrà dimenticato il cellulare.</i></li><li><b>Sich selbst Fragen stellen:</b> <i>Dove avrò messo le chiavi?</i> (Wo habe ich bloss die Schlüssel hingelegt?)</li></ul>
<p class="sp-sig"><b>Signalwörter:</b> quando · dopo che · appena · una volta che · entro (bis spätestens) · fra un anno · forse/probabilmente (bei Vermutungen)</p>
${tip('Die Vermutungsform ist im Italienischen <b>sehr häufig</b> – viel häufiger als «wohl» im Deutschen. Wenn jemand auf «Dov\'è Luca?» mit «Sarà al lavoro» antwortet, ist das keine Zukunft, sondern eine Vermutung!')}`,
x:`Quando avrò finito, ti chiamerò. | Wenn ich fertig bin, rufe ich dich an.
Appena sarò arrivata, ti scriverò. | Sobald ich angekommen bin, schreibe ich dir.
Entro venerdì avremo consegnato il progetto. | Bis Freitag werden wir das Projekt abgegeben haben.
Dov'è Marco? Sarà a casa. | Wo ist Marco? Er wird wohl zu Hause sein.
Non è venuto, avrà avuto da fare. | Er ist nicht gekommen, er hatte wohl zu tun.
Dove avrò messo le chiavi? | Wo habe ich bloss die Schlüssel hingelegt?`,
e:`c|avere|futant
c|andare|futant
c|fare|futant
f|Quando ___ (finire, io) il lavoro, ti chiamerò.|avrò finito
f|Appena ___ (arrivare, noi) a Roma, vi scriveremo.|saremo arrivati/saremo arrivate
f|Dopo che ___ (mangiare, voi), potrete uscire.|avrete mangiato
f|Entro giugno ___ (terminare, loro) i lavori.|avranno terminato
f|Una volta che ___ (capire, tu) la regola, sarà facile.|avrai capito
f|Non risponde. ___ (uscire, lei).|sarà uscita|Vermutung über Vergangenes → Futuro anteriore.
f|Dov'è Luca? – ___ (essere) al lavoro.|sarà|Vermutung über jetzt → Futuro semplice.
f|Marco non è venuto: ___ (avere) da fare.|avrà avuto
f|Che ore ___ (essere)? Forse le dieci.|saranno
f|Dove ___ (mettere, io) gli occhiali?|avrò messo
f|Anna ha un'aria stanca: ___ (dormire) poco.|avrà dormito
f|Fra un anno ___ (imparare, tu) l'italiano benissimo!|avrai imparato
m|«Er hat wohl den Bus verpasst.»|Perderà l'autobus.;*Avrà perso l'autobus.;Aveva perso l'autobus.|Vermutung über Vergangenes: Futuro anteriore.
m|«Sarà a casa» bedeutet hier (Antwort auf «Wo ist Anna?») …|Sie wird nach Hause gehen.;*Sie ist wohl zu Hause.;Sie war zu Hause.|Futuro semplice als Vermutung über die Gegenwart.
m|Welche Form passt? «Quando ___, usciamo.» (nachdem wir gegessen haben)|mangeremo;*avremo mangiato;mangiavamo|Vorzeitig in der Zukunft.
m|Gleiche Bedeutung wie «Avrà dimenticato l'appuntamento»?|Dimenticherà l'appuntamento.;*Deve aver dimenticato l'appuntamento.;Ha dovuto dimenticare l'appuntamento.|dovere + Infinito passato = Vermutung.
x|Appena avrò arrivato, ti chiamo.|Appena sarò arrivato, ti chiamo./Appena sarò arrivata, ti chiamo.|arrivare → essere.
x|Non trovo Paola, sarà andato a casa.|Non trovo Paola, sarà andata a casa.|Paola → andata.
u|Drücke als Vermutung aus (Futuro anteriore).|Probabilmente ha perso le chiavi.|Avrà perso le chiavi.
u|Drücke als Vermutung aus (Futuro semplice).|Probabilmente è stanco.|Sarà stanco.
t|Wenn ich das Buch gelesen habe, gebe ich es dir zurück.|quando avrò letto il libro te lo restituirò/quando avrò letto il libro te lo ridarò/quando avrò letto il libro te lo restituisco
t|Sie ist wohl schon abgereist.|sarà già partita/sarà già partita lei`});
