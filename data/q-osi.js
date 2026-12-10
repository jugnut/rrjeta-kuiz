// Kuizi 1, pjesa e dytë: modeli OSI, TCP/IP, protokollet dhe enkapsulimi.
window.QUESTIONS.push(
{
  id: "o01", t: "osi", fixed: true,
  q: "Cila është radha e duhur e shtresave të modelit OSI nga ajo më e larta te më e ulta?",
  o: [
    "physical, network, application, data link, presentation, session, transport",
    "application, physical, session, transport, network, data link, presentation",
    "application, presentation, physical, session, data link, transport, network",
    "application, presentation, session, transport, network, data link, physical",
    "presentation, data link, session, transport, network, physical, application"
  ],
  a: 3,
  eli5: "Rendit 7 «katet» e OSI nga lart (ajo që sheh përdoruesi) poshtë (kablli).",
  why: "Nga lart poshtë: 7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical. Truk nga poshtë lart: «Please Do Not Throw Sausage Pizza Away».",
  src: ["P1", "P4"]
},
{
  id: "o02", t: "osi",
  q: "Termi OSI qëndron për:",
  o: ["Original Systems Interconnection", "Open Software Interconnection", "Open Systems Interconnection", "Original Security Interconnection"],
  a: 2,
  eli5: "Çfarë do të thotë shkurtimi OSI?",
  why: "OSI = Open Systems Interconnection, model i hapur (jo i një prodhuesi të vetëm) për lidhjen e sistemeve.",
  src: ["P3", "P13"]
},
{
  id: "o03", t: "osi",
  q: "Cili është avantazhi i përdorimit të modelit me shtresa në networking?",
  o: [
    "Lehtëson kuptimin e rrjetit",
    "Ndan kompleksitetin e komunikimit në funksione diskrete më lehtësisht të kuptueshme",
    "Lehtëson standartizimin midis pajisjeve të ndryshme",
    "Të gjitha më sipër"
  ],
  a: 3, fixed: true,
  eli5: "Pse e ndajmë punën e rrjetit në «kate» të veçanta?",
  why: "Të tre pohimet janë të vërteta: shtresat e bëjnë rrjetin më të kuptueshëm, e ndajnë një problem të madh në copa të vogla dhe u lejojnë prodhuesve të ndryshëm të ndërtojnë pajisje që punojnë bashkë.",
  src: ["P1"]
},
{
  id: "o04", t: "osi",
  q: "Në cilën shtresë të modelit OSI operojnë router-at?",
  o: ["Transport", "Network", "Data Link", "Physical"],
  a: 1,
  eli5: "Router-i lexon adresën IP për të zgjedhur rrugën. Në cilin kat jeton IP-ja?",
  why: "Router-at punojnë në shtresën 3 (Network), sepse vendosin rrugën sipas adresës IP. Switch-et punojnë në shtresën 2 (Data Link, me MAC).",
  src: ["P3", "P13"]
},
{
  id: "o05", t: "osi",
  q: "Cila shtresë e modelit OSI është e lidhur me konceptin e adresave IP?",
  o: ["1", "2", "3", "4"],
  a: 2, fixed: true,
  eli5: "IP-ja është «adresa e shtëpisë» së kompjuterit. Në cilin numër kati të OSI vendoset?",
  why: "Adresat IP (logjike) janë në shtresën 3, Network. Shtresa 2 ka adresat MAC, shtresa 4 ka portat.",
  src: ["P3", "P13"]
},
{
  id: "o06", t: "osi",
  q: "Cila nga shtresat e modelit OSI ka si funksion drejtimin ose route-imin e paketave në bazë të adresës unike të rrjetit?",
  o: ["Presentation", "Session", "Network", "Transport"],
  a: 2,
  eli5: "Cili kat i OSI vendos «nga cila rrugë» shkon paketa?",
  why: "Shtresa Network (3) bën routing sipas adresës IP. Transport merret me portat dhe besueshmërinë, Session me seancat, Presentation me formatin.",
  src: ["P1"]
},
{
  id: "o07", t: "osi",
  q: "Nëse mjeti i diagnostikimit të rrjetit identifikon një problem në lidhje me adresat logjike, cila shtresë e modelit OSI është përgjegjëse për këtë problem?",
  o: ["Transport", "Network", "Data Link", "Physical"],
  a: 1,
  eli5: "«Adresë logjike» = adresë IP. Ku jeton ajo?",
  why: "Adresa logjike është adresa IP, e cila i përket shtresës Network. Data Link ka adresën fizike (MAC).",
  src: ["P1"]
},
{
  id: "o08", t: "osi",
  q: "Cila shtresë e modelit OSI përcakton standardet për kabllimin dhe mediumin e komunikimit?",
  o: ["Shtresa 1", "Shtresa 2", "Shtresa 3", "Shtresa 4"],
  a: 0, fixed: true,
  eli5: "Kabllot, prizat, sinjalet elektrike: cili është kati më i poshtëm?",
  why: "Shtresa 1 (Physical) merret me kabllot, konektorët, tensionin dhe bitet në medium.",
  src: ["P1"]
},
{
  id: "o09", t: "osi",
  q: "Cila nga shtresat e modelit OSI ka si funksion kontrollin e aksesit në median e komunikimit?",
  o: ["Presentation", "Physical", "Data Link", "Session"],
  a: 2,
  eli5: "Kush vendos «kush flet radhën» kur shumë pajisje ndajnë të njëjtin kabëll ose valë?",
  why: "Data Link (shtresa 2) ka nënshtresën MAC (Media Access Control) që kontrollon si pajisjet aksesojnë median. Physical vetëm transmeton bitet.",
  src: ["P3"]
},
{
  id: "o10", t: "osi", type: "multi",
  q: "Në cilat shtresa të modelit OSI bën pjesë karta ndërfaqëse e rrjetit (NIC)? (Zgjidh dy)",
  o: ["Presentation", "Session", "Transport", "Data Link", "Physical", "Network"],
  a: [3, 4],
  eli5: "Karta e rrjetit ka adresën MAC dhe nxjerr sinjalin në kabëll. Cilat dy kate janë këto?",
  why: "NIC punon në shtresën 2 (ka adresën MAC dhe ndërton frame-et) dhe në shtresën 1 (e kthen në sinjal elektrik/dritë/radio).",
  src: ["P1"]
},
{
  id: "o11", t: "osi",
  q: "Cilat nga dy shtresat e modelit OSI kanë të njëjtin funksion me shtresën Network Access të modelit TCP/IP?",
  en: "Which two layers of the OSI model have the same functions as the TCP/IP model's Network Access Layer?",
  o: ["Network / Transport", "Transport / Application", "Data Link / Physical", "Application / Session", "Session / Presentation"],
  a: 2,
  eli5: "Kati i poshtëm i TCP/IP është sa dy katet më të poshtme të OSI. Cilat?",
  why: "Network Access në TCP/IP = Data Link (2) + Physical (1) në OSI. Network (3) i përket shtresës Internet, ndërsa Session/Presentation/Application i përkasin shtresës Application.",
  src: ["P2", "P4", "P5"]
},
{
  id: "o12", t: "osi",
  q: "Cilat shtresa të modelit OSI përbëjnë shtresën Application në modelin TCP/IP?",
  o: ["Transport, Session, Presentation", "Session, Data Link, Application", "Network, Session, Presentation", "Application, Presentation, Session"],
  a: 3,
  eli5: "Tre katet e sipërme të OSI bashkohen në një kat në TCP/IP. Cilat?",
  why: "Application e TCP/IP = Application (7) + Presentation (6) + Session (5) e OSI. Transport dhe Network kanë shtresat e tyre më vete në TCP/IP.",
  src: ["P3"]
},
{
  id: "o13", t: "osi",
  q: "Cili është qëllimi i shtresës Network Access të modelit TCP/IP?",
  o: [
    "Përcaktimi i rrugëve dhe packet switching",
    "Prezantimi i të dhënave",
    "Besueshmëria, kontrolli i rrjedhës dhe detektimi i gabimeve",
    "Kontrolli i medias së rrjetit",
    "Ndarja e segmenteve në paketa"
  ],
  a: 3,
  eli5: "Kati më i poshtëm i TCP/IP: me çfarë merret ai?",
  why: "Network Access kontrollon median (kabllo, Wi-Fi) dhe frame-et. Përcaktimi i rrugëve është Internet, besueshmëria është Transport, prezantimi është Application.",
  src: ["P4"]
},
{
  id: "o14", t: "osi",
  q: "Cili është qëllimi kryesor i përcaktimit të portës te Shtresa 4?",
  en: "What is the primary purpose of Layer 4 port assignment?",
  o: [
    "Të identifikojë pajisjet në median lokale",
    "Të identifikojë hapat midis burimit dhe destinacionit",
    "Të identifikojë pajisjet fundore burim dhe destinacion që komunikojnë",
    "Të identifikojë proçeset ose shërbimet që janë duke komunikuar brenda pajisjeve fundore"
  ],
  a: 3,
  eli5: "IP-ja gjen kompjuterin. Porta gjen... çfarë brenda kompjuterit?",
  why: "Porta tregon cilin program/shërbim brenda pajisjes (p.sh. 80 = web, 53 = DNS). Pajisjet fundore i identifikon IP-ja, pajisjet në median lokale i identifikon MAC-u.",
  src: ["P1", "P2", "P4"]
},
{
  id: "o15", t: "osi",
  q: "Segmentet gjenden në shtresën:",
  o: ["Data Link", "Session", "Network", "Transport"],
  a: 3,
  eli5: "Në cilin kat të dhënat priten në copa që quhen «segmente»?",
  why: "PDU sipas shtresës: Transport = segment, Network = paketë, Data Link = frame, Physical = bite.",
  src: ["P3"]
},
{
  id: "o16", t: "osi",
  q: "Cila shtresë e enkapsulon segmentin në paketa?",
  en: "Which layer encapsulates the segment into packets?",
  o: ["Physical", "Data Link", "Network", "Transport"],
  a: 2,
  eli5: "Kush e fut segmentin në një «zarf» me adresë IP dhe e kthen në paketë?",
  why: "Shtresa Network i shton segmentit header-in me IP burim/destinacion dhe e kthen në paketë. Transport krijon segmentin, Data Link e kthen paketën në frame.",
  src: ["P2", "P4"]
},
{
  id: "o17", t: "osi",
  q: "Gjatë procesit të enkapsulimit, çfarë ndodh te shtresa Data Link? (Informacioni shtesë që shton Data Link në paketat duke i kthyer në frame është:)",
  en: "During the encapsulation process, what occurs at the data link layer?",
  o: ["Nuk shtohet asnjë adresë", "Shtohet adresa logjike", "Shtohet adresa fizike", "Shtohet numri i portës së procesit", "Shtohet numri i procesit"],
  a: 2,
  eli5: "Kati 2 i ngjit paketës një etiketë me adresën e kartës së rrjetit. Çfarë adrese është kjo?",
  why: "Data Link shton adresën fizike (MAC) në header-in e frame-it, plus trailer-in për kontrollin e gabimeve. Adresa logjike (IP) shtohet në Network, porta në Transport.",
  src: ["P1", "P2", "P4", "P5"]
},
{
  id: "o18", t: "osi",
  q: "Çfarë lloj adresimi gjendet në shtresën 2 të OSI?",
  en: "Which type of addressing is found at the OSI Layer 2?",
  o: ["Logjik", "Fizik", "IP", "Port"],
  a: 1,
  eli5: "Kati 2 = adresa që është «e vulosur» në kartën e rrjetit. Si quhet?",
  why: "Shtresa 2 përdor adresa fizike (MAC). IP/logjike janë shtresa 3, portat janë shtresa 4.",
  src: ["P2"]
},
{
  id: "o19", t: "osi",
  q: "Çfarë mund të identifikohet duke ekzaminuar header-in e shtresës Network?",
  o: [
    "Pajisjen destinacion në median lokale",
    "Adresën e hostit destinacion",
    "Bitet që do të transferohen në media",
    "Aplikacionin ose proçesin e burimit që krijon të dhënat"
  ],
  a: 1,
  eli5: "Header-i i katit 3 ka IP-të. Çfarë të tregon IP-ja e destinacionit?",
  why: "Header-i IP përmban adresën e hostit destinacion (dhe të burimit). Pajisja në median lokale identifikohet me MAC (shtresa 2), aplikacioni me portë (shtresa 4).",
  src: ["P4"]
},
{
  id: "o20", t: "osi",
  q: "Cila është struktura e duhur e një frame?",
  o: [
    "Transport header, network header, data, frame trailer",
    "Transport header, network header, data, transport trailer",
    "Frame header, network header, transport header, data, frame trailer",
    "Frame header, transport header, network header, data"
  ],
  a: 2,
  eli5: "Si kukulla ruse: cili «zarf» është jashtë dhe cili brenda?",
  why: "Frame-i ka header-in e vet jashtë, pastaj header-in Network (IP), pastaj Transport (porta), pastaj të dhënat, dhe në fund trailer-in e frame-it (kontrolli i gabimeve).",
  src: ["P3", "P13"]
},
{
  id: "o21", t: "osi",
  q: "Ndërkohë që të dhënat lëvizin nga shtresat më të larta drejt shtresave më të ulëta, header-at:",
  o: ["Hiqen", "Modifikohen", "Shtohen", "Riorganizohen"],
  a: 2,
  eli5: "Kur dërgon, çdo kat e mbështjell mesazhin me një letër të re. Çfarë ndodh me header-at?",
  why: "Gjatë enkapsulimit (lart → poshtë, te dërguesi) çdo shtresë shton header-in e vet. Te marrësi (poshtë → lart, dekapsulim) header-at hiqen.",
  src: ["P3", "P13"]
},
{
  id: "o22", t: "osi",
  q: "Çfarë është një PDU?",
  en: "What is a PDU?",
  o: [
    "Korruptim i një frame gjatë transmetimit",
    "Riasemblim i të dhënave në destinacion",
    "Ritransmetim i paketave për shkak të humbjeve",
    "Enkapsulim specifik i një shtrese"
  ],
  a: 3,
  eli5: "PDU është «forma» që kanë të dhënat në një kat të caktuar (segment, paketë, frame). Si përshkruhet kjo?",
  why: "PDU (Protocol Data Unit) është forma e të dhënave në një shtresë të caktuar, pra enkapsulimi specifik i asaj shtrese. Opsionet e tjera përshkruajnë gabime ose procese, jo njësi të dhënash.",
  src: ["P4", "P5"]
},
{
  id: "o23", t: "osi", type: "multi",
  q: "Cilët janë dy funksionet e enkapsulimit? (Zgjidh dy)",
  o: [
    "Të gjurmojë vonesat midis pajisjeve fundore",
    "Të mundësojë në rrjet rrugë konsistente për komunikim",
    "Të lejojë modifikimin e të dhënave origjinale përpara transmetimit",
    "Të identifikojë pjesët e të dhënave si pjesë e të njëjtit komunikim",
    "Të sigurojë që pjesët e të dhënave të mund të drejtohen te pajisja e duhur fundore që merr të dhënat"
  ],
  a: [3, 4],
  eli5: "Pse e vendosim mesazhin në zarfe me etiketa? Dy arsyet kryesore.",
  why: "Header-at e enkapsulimit tregojnë që copat i përkasin të njëjtit komunikim dhe ku duhet të shkojnë. Enkapsulimi nuk mat vonesat, nuk garanton rrugë të njëjtë dhe nuk ndryshon të dhënat origjinale.",
  src: ["P3", "P4"]
},
{
  id: "o24", t: "osi",
  q: "Kur një server i përgjigjet një kërkese web, çfarë ndodh më tej në procesin e enkapsulimit pasi të dhënat e faqes web formatohen dhe ndahen në segmente TCP?",
  en: "When a server responds to a web request, what occurs next in the encapsulation process after the web page data is formatted and separated into TCP segments?",
  o: [
    "Klienti dekapsulon segmentet dhe hap faqen web",
    "Klienti shton adresat IP (ose fizike) të hostit burim dhe atij destinacion në header-in e çdo segmenti",
    "Serveri shton adresat fizike të hostit burim dhe atij destinacion në header-in e paketës",
    "Serveri shton adresat IP të hostit burim dhe atij destinacion në header-in e çdo segmenti",
    "Serveri i konverton të dhënat në bite për t'i transportuar në media"
  ],
  a: 3,
  eli5: "Serveri sapo i ka prerë të dhënat në segmente. Cili është hapi tjetër, një kat më poshtë?",
  why: "Pas segmentit (Transport) vjen shtresa Network: serveri shton IP burim dhe destinacion dhe krijon paketat. Klienti nuk bën asgjë ende (është ana e serverit), adresat fizike shtohen më vonë (Data Link), dhe bitet janë hapi i fundit.",
  src: ["P1", "P2", "P3", "P4"]
},
{
  id: "o25", t: "osi", type: "multi",
  q: "Zgjidhni pohimet korrekte në lidhje me protokollet e rrjetit. (Zgjidh tre)",
  o: [
    "Përcaktojnë formatin e mesazheve",
    "Përcaktojnë me saktësi sesi të kryen funksionet e një shtrese",
    "Cilësojnë funksionet e nevojshme për komunikimin midis shtresave",
    "Përcaktojnë procesin e vendosjes dhe përfundimit të komunikimit midis hosteve",
    "Nuk kryejnë standartizimin midis hosteve të teknologjive dhe shitësve të ndryshëm"
  ],
  a: [0, 2, 3],
  eli5: "Çfarë përcaktojnë «rregullat e lojës» në rrjet? Zgjidh tre gjërat e vërteta.",
  why: "Protokollet përcaktojnë formatin e mesazheve, funksionet midis shtresave dhe si fillon e mbaron komunikimi. Ato thonë ÇFARË duhet bërë, jo SI implementohet saktësisht, dhe pikërisht ato sjellin standardizim mes prodhuesve.",
  src: ["P1"]
},
{
  id: "o26", t: "osi", type: "multi",
  q: "Zgjidhni pohimet korrekte në lidhje me protokollet e rrjetit. (Zgjidh tre)",
  o: [
    "Përcaktojnë strukturën e PDU-së specifike të shtresës",
    "Diktojnë se si të përmbushen funksionet e një shtrese",
    "Cilësojnë funksionet e nevojshme për komunikimin midis shtresave",
    "Kufizojnë nevojën për përshtatshmërinë e hardware-it",
    "Kërkojnë enkapsulim në varësi të shtresave",
    "Eleminojnë standardizimin midis shitësve"
  ],
  a: [0, 2, 4],
  note: "Pyetje Cisco (CCNA). Përgjigja e zakonshme e çelësit Cisco është a, c, e. Nëse profesori ka çelës tjetër, opsioni b është ai që diskutohet më shumë.",
  eli5: "Si pyetja e mëparshme, por me opsione të tjera. Cilat tre janë të vërteta?",
  why: "Protokollet përcaktojnë strukturën e PDU-së, funksionet midis shtresave dhe enkapsulimin që varet nga shtresa. Ato nuk diktojnë si implementohen funksionet, nuk «kufizojnë» hardware-in dhe nuk eliminojnë standardizimin (përkundrazi, e sjellin).",
  src: ["P4"]
},
{
  id: "o27", t: "osi",
  q: "Zgjidhni pohimin që është korrekt në lidhje me protokollet e rrjetit.",
  en: "Select the statement that is correct concerning network protocols.",
  o: [
    "Përcaktojnë strukturën e PDU-ve specifike të shtresës",
    "Diktojnë se si të përmbushen funksionet e shtresës",
    "Kufizojnë nevojën për përshtatshmëri të hardware-it",
    "Eleminojnë standardizimin midis shitësve"
  ],
  a: 0,
  eli5: "Vetëm një është e vërtetë: çfarë përcaktojnë protokollet?",
  why: "Protokollet përcaktojnë strukturën e PDU-ve (si duket një segment, paketë, frame). Ato nuk diktojnë implementimin, nuk kufizojnë hardware-in dhe sjellin (jo eliminojnë) standardizim.",
  src: ["P2"]
},
{
  id: "o28", t: "osi", type: "match",
  q: "Vendosni termat e rrjetit në shtresën përkatëse. (Jo të gjitha mund të përdoren)",
  items: [
    { t: "Frame", a: "Data Link" },
    { t: "Adresë IP", a: "Network" },
    { t: "Adresë MAC", a: "Data Link" },
    { t: "Adresë logjike", a: "Network" },
    { t: "Paketë", a: "Network" },
    { t: "Adresë fizike", a: "Data Link" },
    { t: "Numër porte", a: "Transport" },
    { t: "Segment", a: "Transport" },
    { t: "Bit", a: "Asnjëra (Physical)" },
    { t: "Numër sekuencial", a: "Transport" }
  ],
  choices: ["Transport", "Network", "Data Link", "Asnjëra (Physical)"],
  eli5: "Çdo kat ka «fjalorin» e vet. Vendos çdo fjalë në katin e saj.",
  why: "Transport: segment, numër porte, numër sekuencial. Network: paketë, adresë IP (= logjike). Data Link: frame, adresë MAC (= fizike). Bit-i i përket Physical, që nuk ishte në listë, prandaj mbetet i papërdorur.",
  src: ["P4"]
},
{
  id: "o29", t: "osi", type: "match",
  q: "Lidhni funksionet e shtresave të OSI me shtresat përkatëse.",
  items: [
    { t: "Përcakton proçedurat për të aksesuar median", a: "2 Data Link" },
    { t: "Standardizon formatin e të dhënave midis sistemeve", a: "6 Presentation" },
    { t: "I jep udhë paketave sipas adresës unike të rrjetit", a: "3 Network" },
    { t: "Kabllimi, tensioni, bitet, shkalla e dërgesës së të dhënave", a: "1 Physical" },
    { t: "Menaxhon sesionet dhe dialogjet e përdoruesit", a: "5 Session" },
    { t: "Përcakton ndërfaqësin midis aplikacioneve", a: "7 Application" },
    { t: "Dërgimi i mesazheve skaj më skaj përgjatë rrjetit", a: "4 Transport" }
  ],
  choices: ["7 Application", "6 Presentation", "5 Session", "4 Transport", "3 Network", "2 Data Link", "1 Physical"],
  eli5: "Çdo kat i OSI ka një punë. Lidh punën me katin.",
  why: "Physical = kabllo e sinjale. Data Link = aksesi në media (MAC). Network = routing me IP. Transport = dërgim skaj më skaj. Session = seancat. Presentation = formati, kodimi, enkriptimi. Application = ndërfaqja me programet.",
  src: ["P4"]
},
{
  id: "o30", t: "osi",
  q: "Cili informacion shtohet në header-in e frame-it në shtresën Data Link gjatë enkapsulimit?",
  o: [
    "Adresat IP të burimit dhe të destinacionit",
    "Numrat e portave të burimit dhe të destinacionit",
    "Adresat fizike (MAC) të burimit dhe të destinacionit",
    "Numri sekuencial i segmentit"
  ],
  a: 2,
  eli5: "Data Link është «postieri i lagjes»: i duhet adresa fizike e kartës së rrjetit (MAC).",
  why: "Data Link e kthen paketën në frame duke shtuar adresat MAC (fizike). Adresat IP i shton shtresa Network, portat dhe numri sekuencial janë në header-in e shtresës Transport. Pyetje e ngjashme: o17.",
  src: ["P13"]
},
{
  id: "o31", t: "osi", type: "multi",
  q: "Cilat nga elementet e mëposhtme përcaktohen nga protokollet e komunikimit në rrjet? (Zgjidh dy)",
  o: [
    "Formati dhe madhësia e mesazhit",
    "Koha e dërgimit dhe kontrolli i rrjedhës së mesazheve (timing)",
    "Ngjyra e kabllove të instaluara",
    "Prodhuesi i pajisjeve të përdorura"
  ],
  a: [0, 1],
  eli5: "Protokolli është «gramatika» e bisedës: si duket mesazhi dhe kur e dërgon. Jo ngjyra e telit.",
  why: "Protokollet përcaktojnë formatin, madhësinë, kodimin, kohën (timing), kontrollin e rrjedhës dhe opsionet e dërgimit të mesazheve. Ngjyra e kabllove dhe prodhuesi s'kanë lidhje: protokollet ekzistojnë pikërisht që pajisje nga prodhues të ndryshëm të flasin bashkë.",
  src: ["P13"]
},
{
  id: "o32", t: "osi", type: "multi",
  q: "Cilat nga veprimet e mëposhtme kryhen nga një pajisje fundore kur dërgon të dhëna në rrjet? (Zgjidh dy)",
  o: [
    "Enkapsulon të dhënat nëpër shtresat e modelit",
    "Vendos prioritete QoS për trafikun e gjithë rrjetit",
    "Rigjeneron sinjalet e dobësuara për pajisjet e tjera",
    "Shton adresat IP të burimit dhe të destinacionit në header-in e paketës"
  ],
  a: [0, 3],
  eli5: "Laptopi që dërgon një mesazh e paketon vetë dhe shkruan adresat mbi zarf. Punët e «rrugës» i bëjnë router-at dhe switch-et.",
  why: "Pajisja fundore (burimi) e enkapsulon mesazhin nga shtresa Application poshtë dhe shton adresat IP burim/destinacion në header-in e paketës. Rigjenerimi i sinjaleve dhe vendosja e QoS për gjithë rrjetin janë punë të pajisjeve të ndërmjetme.",
  src: ["P13"]
}
);
