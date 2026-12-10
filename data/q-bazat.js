// Kuizi 1, pjesa e parë: bazat e rrjetit (pajisje, lloje rrjetesh, cilësitë e rrjetit).
window.QUESTIONS.push(
{
  id: "b01", t: "bazat",
  q: "Cili term përshkruan një bashkësi specifike rregullash që përcaktojnë formatin e mesazheve dhe procesin e enkapsulimit, dhe që drejtojnë komunikimin midis hosteve të teknologjive dhe prodhuesve të ndryshëm?",
  en: "Which term describes a specific set of rules that determines the formatting of messages and the process of encapsulation used to forward data?",
  o: ["Segmentim", "Riasemblim", "Multipleksim", "Protokoll", "QoS"],
  a: 3,
  eli5: "Si quhen «rregullat e lojës» që duhet t'i ndjekin dy kompjutera që të kuptojnë njëri-tjetrin?",
  why: "Protokolli është një grup rregullash që përcakton si formatohen, dërgohen dhe merren mesazhet. Segmentimi është ndarja e të dhënave në copa, riasemblimi është bashkimi i tyre përsëri, multipleksimi është përzierja e disa rrjedhave në një kanal, QoS është prioritizimi i trafikut. Asnjëra nga këto nuk është «bashkësi rregullash».",
  src: ["P1", "P2"]
},
{
  id: "b02", t: "bazat",
  q: "Cili është roli i Cilësisë së Shërbimit (QoS) në një rrjet konvergjues?",
  en: "What is the role of QoS in a converged network?",
  o: [
    "Siguron që i gjithë trafiku që tejkalon nivelet e vlefshme të bandwidth-it të refuzohet",
    "Vendos prioritetet e dërgimit për llojet e ndryshme të komunikimit në një rrjet",
    "Përcakton prioritete në mënyrë precize për të gjithë komunikimin në rrjet",
    "Lejon që bandwidth-i i papërdorur të shpërndahet te organizatat e tjera brenda rrjetit"
  ],
  a: 1,
  eli5: "Kur zëri, videoja dhe të dhënat ndajnë të njëjtën «rrugë», kush vendos se kush kalon i pari?",
  why: "QoS u jep përparësi llojeve të caktuara të trafikut (p.sh. thirrjet zanore dhe videoja para shkarkimeve). Nuk hedh poshtë gjithë trafikun e tepërt, nuk vendos prioritet «precize» për çdo komunikim të vetëm, dhe nuk ka të bëjë me ndarjen e bandwidth-it me organizata të tjera.",
  src: ["P1", "P2", "P3", "P4", "P13"]
},
{
  id: "b03", t: "bazat",
  q: "Cili tip rrjeti ofron akses vetëm për anëtarët, punonjësit e një organizate apo kompanie?",
  o: ["Intranet", "Extranet", "Internet", "Internetwork"],
  a: 0,
  eli5: "Si quhet «interneti i brendshëm» i një kompanie, ku hyjnë vetëm punonjësit?",
  why: "Intraneti është rrjet privat vetëm për njerëzit brenda organizatës. Extraneti u jep akses të kufizuar edhe palëve të jashtme (klientë, furnitorë). Interneti është i hapur për këdo. Internetwork është thjesht një rrjet i përbërë nga shumë rrjete.",
  src: ["P1"]
},
{
  id: "b04", t: "bazat",
  q: "Cili tip rrjeti u siguron konsumatorëve akses të kufizuar në të dhënat e korporatës, si inventarët, listat e pjesëve dhe porositë?",
  en: "Which type of network provides customers with limited access to corporate data, such as inventory, parts lists, and orders?",
  o: ["Intranet", "Extranet", "Internetwork", "Internet"],
  a: 1,
  eli5: "Kompania hap një «derë të vogël» që klientët të shohin vetëm porositë e tyre. Si quhet ky rrjet?",
  why: "Extraneti është pjesë e rrjetit të kompanisë që u hapet në mënyrë të kontrolluar njerëzve jashtë saj (klientë, furnitorë). Intraneti është vetëm për punonjësit. Interneti është publik. Internetwork është term i përgjithshëm për rrjete të lidhura.",
  src: ["P2", "P3", "P4", "P5", "P13"]
},
{
  id: "b05", t: "bazat",
  q: "Cila prej pajisjeve të mëposhtme konsiderohet si pajisje e ndërmjetme?",
  en: "What device is considered an intermediary device?",
  o: ["Barcode scanner", "IP phone", "Laptop", "Printer", "File server", "Switch"],
  a: 5,
  eli5: "Cila pajisje nuk e përdor njeri direkt, por vetëm i kalon mesazhet nga një pajisje te tjetra?",
  why: "Pajisjet e ndërmjetme (switch, router, firewall, access point) lidhin pajisjet fundore dhe drejtojnë trafikun. IP phone, laptopi, printeri, skaneri dhe serveri janë pajisje fundore: aty fillon ose mbaron mesazhi.",
  src: ["P1", "P2", "P4"]
},
{
  id: "b06", t: "bazat",
  q: "Cila prej pajisjeve të mëposhtme konsiderohet si pajisje fundore?",
  o: ["Switch", "Router", "Kamera", "Firewall"],
  a: 2,
  eli5: "Cila pajisje është «fillimi ose fundi» i mesazhit, jo ndërmjetësi?",
  why: "Kamera (p.sh. kamera IP) krijon të dhëna, prandaj është pajisje fundore. Switch-i, router-i dhe firewall-i janë pajisje të ndërmjetme që vetëm kalojnë dhe filtrojnë trafikun.",
  src: ["P3", "P13"]
},
{
  id: "b07", t: "bazat",
  q: "Cili pohim identifikon në mënyrë korrekte rolin e pajisjeve të ndërmjetme në rrjet?",
  en: "Which statement correctly identifies the role of intermediary devices in the network?",
  o: ["Fillojnë komunikimin e të dhënave", "Janë origjina e rrjedhës së të dhënave", "Menaxhojnë rrjedhën e të dhënave", "Janë pika përfundimtare e rrjedhës së të dhënave"],
  a: 2,
  eli5: "Çfarë bëjnë «policët e trafikut» të rrjetit (switch, router)?",
  why: "Pajisjet e ndërmjetme menaxhojnë dhe drejtojnë rrjedhën e të dhënave. Fillimi, origjina dhe pika përfundimtare janë rolet e pajisjeve fundore (PC, telefon, server).",
  src: ["P2"]
},
{
  id: "b08", t: "bazat", type: "multi",
  q: "Cilët pohime identifikojnë në mënyrë korrekte rolin e pajisjeve të ndërmjetme në rrjet? (Zgjidh tre)",
  o: [
    "Përcaktojnë rrugët për të dhënat",
    "Fillojnë komunikimin",
    "Rigjenerojnë dhe ritransmetojnë sinjalin e të dhënave",
    "Janë origjina e rrjedhës së të dhënave",
    "Menaxhojnë rrjedhën e të dhënave",
    "Janë pika e fundit (ndërprerja) e rrjedhës së të dhënave"
  ],
  a: [0, 2, 4],
  eli5: "Zgjidh tre punët që bën ndërmjetësi (jo ai që dërgon apo merr mesazhin).",
  why: "Pajisjet e ndërmjetme zgjedhin rrugën, e rigjenerojnë sinjalin që të mos dobësohet, dhe menaxhojnë rrjedhën. Fillimi, origjina dhe fundi i komunikimit janë punë e pajisjeve fundore.",
  src: ["P4"]
},
{
  id: "b09", t: "bazat", type: "multi",
  q: "Cili nga pohimet e mëposhtme është i vërtetë përsa i përket rolit të pajisjeve të ndërmjetme në rrjet? (Zgjidh tre)",
  o: [
    "Rigjenerimi dhe ritransmetimi i sinjalit të të dhënave",
    "Janë origjina e rrjedhës së të dhënave",
    "Kanë informacion dhe përcaktojnë rrugët për të dhënat",
    "Klasifikojnë dhe drejtojnë mesazhet në bazë të prioriteteve QoS",
    "Janë pika e fundit e rrjedhës së të dhënave"
  ],
  a: [0, 2, 3],
  eli5: "Si më sipër: cilat tre gjëra i bën pajisja që qëndron në mes të rrugës?",
  why: "Pajisjet e ndërmjetme rigjenerojnë sinjalin, mbajnë informacion për rrugët (p.sh. tabela routing) dhe mund të klasifikojnë trafikun sipas QoS. Origjina dhe fundi i të dhënave janë pajisjet fundore.",
  src: ["P3"]
},
{
  id: "b10", t: "bazat",
  q: "Cila karakteristikë i referohet saktë pajisjeve fundore në një rrjet?",
  en: "Which characteristic correctly refers to end devices in a network?",
  o: ["Menaxhojnë rrjedhën e të dhënave", "Janë origjina e rrjedhës së të dhënave", "Rigjenerojnë dhe ritransmetojnë sinjalet", "Përcaktojnë rrugët për të dhënat"],
  a: 1,
  eli5: "Telefoni ose laptopi yt: çfarë bën ai në rrjet?",
  why: "Pajisjet fundore krijojnë (ose marrin në fund) të dhënat. Menaxhimi i rrjedhës, rigjenerimi i sinjalit dhe zgjedhja e rrugës janë punë e pajisjeve të ndërmjetme.",
  src: ["P5"]
},
{
  id: "b11", t: "bazat",
  q: "Duke ju referuar figurës, cila është bashkësia e pajisjeve që përmban vetëm pajisje fundore?",
  img: "img/topologji.jpg",
  cap: "A, C, D = router (D është wireless) · B, G = switch · E, H = laptop · F = IP phone · I = server · J = printer",
  o: ["A, C, D", "B, E, G, H", "C, D, G, H, I, J", "D, E, F, H, I, J", "E, F, H, I, J"],
  a: 4,
  eli5: "Gjej në figurë vetëm pajisjet që i përdorin njerëzit (laptopë, telefon, server, printer), jo router-at dhe switch-et.",
  why: "E dhe H janë laptopë, F është IP phone, I është server, J është printer: të gjitha fundore. A, C, D janë router-a dhe B, G janë switch-e, pra të ndërmjetme. Çdo opsion që përmban A, B, C, D ose G është i gabuar.",
  src: ["P1", "P13"]
},
{
  id: "b12", t: "bazat",
  q: "Duke ju referuar figurës, cila është bashkësia e pajisjeve që përmban vetëm pajisje të ndërmjetme?",
  img: "img/topologji.jpg",
  cap: "A, C, D = router (D është wireless) · B, G = switch · E, H = laptop · F = IP phone · I = server · J = printer",
  o: ["A, C, J", "B, E, G, H", "A, B, C, D, G", "A, B, C, D, F", "E, F, H, I, J"],
  a: 2,
  eli5: "Gjej vetëm «kutitë e rrjetit» (router-at dhe switch-et), jo pajisjet e njerëzve.",
  why: "Router-at A, C, D dhe switch-et B, G janë pajisje të ndërmjetme. J (printer), E, H (laptopë), F (telefon) dhe I (server) janë fundore, ndaj çdo opsion me to është gabim.",
  src: ["P3", "P13"]
},
{
  id: "b13", t: "bazat",
  q: "Duke marrë parasysh kriterin e distancës që media mund të mbartë me sukses sinjalin, cila media komunikimi është më e mira, pra që e mbart më larg me sukses sinjalin?",
  o: ["Kablli i bakrit", "Transmetimi wireless", "Fibra optike"],
  a: 2,
  eli5: "Cili «kabëll» e çon sinjalin më larg pa u dobësuar?",
  why: "Fibra optike e çon sinjalin me dritë dhe humbet shumë pak, prandaj arrin kilometra të tëra. Bakri (rreth 100 m për Ethernet) dhe wireless (dhjetëra metra) dobësohen shumë më shpejt.",
  src: ["P1"]
},
{
  id: "b14", t: "bazat",
  q: "Duke marrë parasysh kriterin e sasisë dhe shpejtësisë së transmetimit të të dhënave, cila media komunikimi është më pak e preferueshme, pra më e ngadaltë?",
  o: ["Kablli i bakrit", "Transmetimi wireless", "Fibra optike"],
  a: 1,
  eli5: "Cila mënyrë lidhjeje është zakonisht më e ngadalta?",
  why: "Wireless-i ndan ajrin me pajisje të tjera, ka ndërhyrje dhe humbje, ndaj zakonisht jep shpejtësinë më të ulët. Fibra është më e shpejta, bakri vjen në mes.",
  src: ["P3"]
},
{
  id: "b15", t: "bazat",
  q: "Cili term përshkruan një komunikim në rrjet ku një bankë ka 24 orë akses të dedikuar në një ATM?",
  o: ["Connectionless dhe packet-switched", "Packet-switched dhe connection-oriented", "Circuit-switched dhe connection-oriented", "Circuit-switched dhe connectionless"],
  a: 2,
  eli5: "Banka ka një «linjë telefonike» të rezervuar vetëm për ATM-në, gjithë ditën. Si quhet kjo?",
  why: "Një lidhje e dedikuar, e rezervuar gjatë gjithë kohës, është circuit-switched (qark i rezervuar) dhe connection-oriented (lidhja vendoset para komunikimit). Packet-switched do të thotë që paketat ndajnë rrugët me të tjerët, dhe një qark i dedikuar nuk mund të jetë connectionless.",
  src: ["P1"]
},
{
  id: "b16", t: "bazat",
  q: "Cili term përshkruan një platformë të përbashkët për lloje të ndryshme të rrjetave të komunikimit?",
  o: ["Përshkallëzimi", "Toleranca ndaj dështimeve", "Cilësia e Shërbimit", "Konvergjenca"],
  a: 3,
  eli5: "Kur telefoni, televizori dhe interneti kalojnë të gjithë nëpër të njëjtin rrjet, si quhet kjo?",
  why: "Konvergjenca është bashkimi i zërit, videos dhe të dhënave në një rrjet të vetëm. Përshkallëzimi është rritja e rrjetit, toleranca ndaj dështimeve është vazhdimi i punës kur prishet diçka, QoS është prioritizimi.",
  src: ["P1"]
},
{
  id: "b17", t: "bazat", type: "multi",
  q: "Për cilat arsye teknologjia circuit-switched, connection-oriented u zëvendësua kur u zhvillua Interneti? (Zgjidh tre)",
  o: [
    "Teknologjitë circuit-switched kërkonin që një mesazh të ndahej në shumë blloqe mesazhesh që përmbajnë informacione adresimi",
    "Rrjetat circuit-switched nuk krijonin automatikisht qarqe alternative në rast dështimi",
    "Teknologjitë circuit-switched kërkonin që një qark i hapur midis hosteve fundore të krijohej edhe pse nuk po transferoheshin të dhëna",
    "Cilësia dhe konsistenca e mesazheve të transmetuar në një rrjet circuit-switched connection-oriented nuk mund të garantohej",
    "Vendosja e disa qarqeve të hapura, simultane, për tolerancën ndaj dështimeve ishte e kushtueshme"
  ],
  a: [1, 2, 4],
  eli5: "Pse rrjeti i vjetër «telefonik» (një linjë e rezervuar për çdo bisedë) nuk u përshtat për internetin?",
  why: "Qarqet e rezervuara nuk gjenin vetë rrugë alternative kur prishej një lidhje, mbanin linjën të zënë edhe kur s'flitej, dhe rezervimi i qarqeve rezervë ishte shumë i shtrenjtë. Ndarja e mesazhit në blloqe me adresa është tipar i packet-switching (jo i circuit-switching), dhe cilësia në circuit-switching në fakt është e garantuar.",
  src: ["P1", "P4"]
},
{
  id: "b18", t: "bazat", type: "multi",
  q: "Për cilat arsye teknologjia packet-switched connectionless e komunikimit të të dhënave u përdor (dhe u bë e përdorshme masivisht) kur u zhvillua Interneti? (Zgjidh tre)",
  en: "For which reason was a packet-switched connectionless data communications technology used when developing the Internet?",
  o: [
    "Paketat e të dhënave mund të udhëtojnë në shumë rrugë të rrjetit në të njëjtën kohë",
    "Lejon faturimin e rrjetit vetëm për sasinë e kohës që lidhja e komunikimit është përdorur",
    "Përdor në mënyrë efektive infrastrukturën e rrjetit për të transferuar të dhënat",
    "Kërkon që të vendoset një kanal ose rrugë (circuit) midis hostit burim dhe atij destinacion përpara se të dhënat të fillojnë të transferohen",
    "Mund të përshtatet shpejt me humbjen ose ndërprerjen momentale të komunikimit"
  ],
  a: [0, 2, 4],
  note: "Në versionin anglisht ishte me një përgjigje: «Data packets can travel multiple paths through the network simultaneously».",
  eli5: "Pse interneti i ndan të dhënat në «pako të vogla» që mund të shkojnë secila nga rruga e vet?",
  why: "Paketat mund të marrin rrugë të ndryshme njëkohësisht, linjat ndahen me të tjerët (përdorim efikas), dhe nëse një rrugë bie, paketat devijojnë menjëherë. Faturimi sipas kohës së lidhjes dhe vendosja e një qarku para dërgimit janë tipare të circuit-switching.",
  src: ["P2", "P3", "P4"]
},
{
  id: "b19", t: "bazat", type: "multi",
  q: "Cilat nga përcaktimet e mëposhtme përshkruajnë saktë një LAN? (Zgjidh dy)",
  o: [
    "Rrjeti administrohet nga një organizatë e vetme",
    "Siguria dhe kontrolli i aksesit në rrjet kontrollohen nga ISP",
    "Rrjeti zakonisht mbulon një zonë gjeografike të kufizuar",
    "Rrjeti zakonisht mbulon një zonë gjeografike të gjerë",
    "Një LAN përfshin disa WAN"
  ],
  a: [0, 2],
  eli5: "Rrjeti i shtëpisë ose i laboratorit: kush e menaxhon dhe sa vend zë?",
  why: "LAN-i mbulon një zonë të vogël (shtëpi, zyrë, kampus) dhe e menaxhon një organizatë e vetme. ISP-ja dhe zonat e gjera lidhen me WAN-in, dhe është e kundërta: një WAN lidh shumë LAN, jo LAN-i përfshin WAN.",
  src: ["P1"]
},
{
  id: "b20", t: "bazat",
  q: "Cili pohim përshkruan më mirë një rrjet lokal (LAN)?",
  en: "Which statement best describes a Local Area Network (LAN)?",
  o: [
    "Rrjeti administrohet nga një organizatë e vetme",
    "Lidhja midis segmenteve në LAN zakonisht bëhet nëpërmjet një linje të marrë me qira (leased connection)",
    "Siguria dhe kontrolli i aksesit në rrjet kontrollohen nga një ofrues shërbimi",
    "Secili skaj i rrjetit zakonisht lidhet me një ofrues shërbimesh telekomunikacioni (TSP)"
  ],
  a: 0,
  eli5: "Kush «zotëron» rrjetin e shtëpisë apo të shkollës?",
  why: "LAN-i administrohet nga një organizatë e vetme. Linjat me qira, ofruesit e shërbimit dhe TSP-të janë tipare të WAN-it.",
  src: ["P2", "P5"]
},
{
  id: "b21", t: "bazat",
  q: "Një kompani ka zyra në Toronto dhe Chicago. Rrjetat e të dy vendeve janë të lidhur për të komunikuar me njëri-tjetrin. Ky konsiderohet një shembull i:",
  o: ["LAN", "WAN", "JAN", "VAN"],
  a: 1,
  eli5: "Dy zyra në dy qytete të ndryshme të lidhura bashkë: rrjet i vogël apo i madh?",
  why: "Rrjeti që lidh LAN-e në qytete ose shtete të ndryshme është WAN (Wide Area Network). LAN është lokal, ndërsa JAN dhe VAN nuk janë terma standardë këtu.",
  src: ["P3"]
},
{
  id: "b22", t: "bazat",
  q: "Cili kriter është plotësuar për arkitekturën e rrjetit që mbështet zgjerimin e infrastrukturës së rrjetit për përdorues dhe aplikacione të reja?",
  en: "Which criterion has been met for the network architecture that supports expansion of the network infrastructure to support new users and applications?",
  o: ["Cilësia e shërbimit", "Përshkallëzimi (Scalability)", "Siguria", "Toleranca ndaj dështimeve"],
  a: 1,
  eli5: "Rrjeti që «rritet» lehtë kur vijnë më shumë njerëz: si quhet kjo cilësi?",
  why: "Përshkallëzimi do të thotë që rrjeti mund të rritet pa u prishur performanca. QoS është prioritizimi, siguria mbron të dhënat, toleranca ndaj dështimeve e mban rrjetin gjallë kur prishet diçka.",
  src: ["P2"]
},
{
  id: "b23", t: "bazat",
  q: "Cili kriter është plotësuar për arkitekturën e rrjetit që kufizon ndikimin e dështimeve hardware ose software dhe ofron mekanizma për rikuperimin nga dështimet?",
  en: "Which criterion has been met for the network architecture that limits the impact of hardware or software failures and provides failure recovery mechanisms?",
  o: ["Cilësia e shërbimit", "Përshkallëzimi", "Siguria", "Toleranca ndaj dështimeve"],
  a: 3,
  eli5: "Nëse prishet një kabëll ose router, rrjeti vazhdon punën. Si quhet kjo?",
  why: "Toleranca ndaj dështimeve (fault tolerance) arrihet me rrugë dhe pajisje rezervë, që kur bie njëra, trafiku kalon nga tjetra.",
  src: ["P5"]
},
{
  id: "b24", t: "bazat", type: "multi",
  q: "Cilët janë dy komponentët e arkitekturës së rrjetit? (Zgjidh dy)",
  en: "What is a component of network architecture? (Choose two)",
  o: [
    "Njerëzit që përbëjnë rrjetin human",
    "Shërbimet dhe protokollet që lëvizin mesazhet përgjatë rrjetit",
    "Të dhënat e transferuara përgjatë rrjetit",
    "Teknologjitë që mbështesin komunikimin në rrjet",
    "Korporatat që operojnë dhe mirëmbajnë rrjetin e të dhënave"
  ],
  a: [1, 3],
  note: "Në versionin anglisht mungonte opsioni «shërbimet dhe protokollet»; aty e vetmja e saktë ishte «Technologies that support network communications».",
  eli5: "Nga çfarë «ndërtohet» një rrjet si sistem: njerëz, të dhëna, apo teknologji dhe rregulla?",
  why: "Arkitektura e rrjetit përbëhet nga teknologjitë (hardware, media) dhe shërbimet e protokollet që i lëvizin mesazhet. Njerëzit dhe korporatat janë përdorues ose operatorë, ndërsa të dhënat janë ajo që transportohet, jo pjesë e arkitekturës.",
  src: ["P2", "P4"]
},
{
  id: "b25", t: "bazat",
  q: "Cilat procese duhet të ndodhin në trafikun e rrjetit në mënyrë që strategjitë e cilësisë së shërbimit të funksionojnë në rregull?",
  en: "Which processes occur to network traffic so that quality of service strategies work correctly?",
  o: [
    "Trafiku klasifikohet bazuar në kërkesat për cilësinë e shërbimit",
    "Trafiku web vendoset gjithmonë në radhë me prioritet të lartë për t'u procesuar",
    "Filmat dixhitalë vendosen gjithmonë në radhë me prioritet të lartë për t'u procesuar",
    "Trafiku email vendoset gjithmonë në radhë me prioritet të ulët"
  ],
  a: 0,
  eli5: "Që QoS të punojë, së pari duhet të dish çfarë lloj trafiku ke. Si quhet ky hap?",
  why: "QoS fillon me klasifikimin e trafikut sipas nevojave (zë, video, email...). Fjala «gjithmonë» i bën opsionet e tjera të gabuara: prioritetet varen nga politika e rrjetit, jo nga rregulla fikse.",
  src: ["P2", "P5"]
},
{
  id: "b26", t: "bazat", type: "multi",
  q: "Cilat procese duhet të ndodhin në trafikun e rrjetit në mënyrë që strategjitë e cilësisë së shërbimit të funksionojnë në rregull? (Zgjidh dy)",
  o: [
    "Trafiku klasifikohet bazuar në kërkesat për cilësinë e shërbimit",
    "Vendosen prioritete për çdo klasifikim të të dhënave të aplikacionit",
    "Trafiku web vendoset gjithmonë në radhë me prioritet të lartë për t'u procesuar",
    "Filmat dixhitalë vendosen gjithmonë në radhë me prioritet të lartë për t'u procesuar",
    "Trafiku email vendoset gjithmonë në radhë me prioritet të ulët"
  ],
  a: [0, 1],
  eli5: "Dy hapat e QoS: «ndaje trafikun në grupe» dhe «jepi çdo grupi një rëndësi».",
  why: "Fillimisht trafiku klasifikohet, pastaj çdo klase i caktohet një prioritet. Opsionet me «gjithmonë» janë të gabuara sepse prioriteti nuk është fiks për çdo lloj trafiku.",
  src: ["P4"]
},
{
  id: "b27", t: "bazat",
  q: "Çfarë e balancon rëndësinë e trafikut dhe karakteristikat e tij në mënyrë që të menaxhohen të dhënat?",
  o: ["Administrimi i rrjetit", "Trafiku i rrjetit", "Strategjia QoS", "Vlerësimi i rrjetit"],
  a: 2,
  eli5: "Kush vendos se cili trafik është më i rëndësishëm dhe si trajtohet?",
  why: "Strategjia QoS peshon rëndësinë e çdo lloj trafiku dhe nevojat e tij (vonesa, bandwidth) për të menaxhuar të dhënat. Opsionet e tjera janë terma të përgjithshëm.",
  src: ["P4"]
},
{
  id: "b28", t: "bazat",
  q: "Cila formë e komunikimit është një komunikim në kohë reale, i bazuar në tekst, që përdoret midis dy ose më shumë njerëzve për të komunikuar me njëri-tjetrin?",
  en: "Which form of communication is a real-time text-based communication type used between two or more people who use mostly text to communicate with each other?",
  o: ["Weblogs", "Wikis", "Instant messaging", "Podcasting", "Mjetet e bashkëpunimit"],
  a: 2,
  eli5: "Si quhet të shkruash mesazhe që tjetri i sheh menjëherë (si WhatsApp ose Messenger)?",
  why: "Instant Messaging është tekst në kohë reale. Blogu dhe wiki janë faqe që lexohen më vonë, podcast-i është audio, mjetet e bashkëpunimit janë kategori më e gjerë.",
  src: ["P2", "P4"]
},
{
  id: "b29", t: "bazat",
  q: "Cili nga faktorët e mëposhtëm është një faktor i brendshëm që ndikon në suksesin e një komunikimi?",
  o: [
    "Numri i herëve që mesazhi duhet të ridrejtohet ose riadresohet",
    "Rëndësia e mesazhit",
    "Numri i mesazheve të tjerë që janë duke u transmetuar në të njëjtën kohë në rrjet",
    "Cilësia e rrugës midis hostit burim dhe atij destinacion"
  ],
  a: 1,
  eli5: "Çfarë vjen nga vetë mesazhi (jo nga rrjeti) dhe ndikon nëse arrin mirë?",
  why: "Faktorët e brendshëm lidhen me vetë mesazhin: madhësia, kompleksiteti dhe rëndësia e tij. Ridrejtimet, trafiku i njëkohshëm dhe cilësia e rrugës janë faktorë të jashtëm (të rrjetit).",
  src: ["P3", "P13"]
},
{
  id: "b30", t: "bazat", type: "multi",
  q: "Cili prej termave të mëposhtëm është element i rrjetit (i komunikimit)? (Zgjidh dy)",
  o: ["Burimi ose dërguesi", "Përshkallëzimi", "Kanali ose mediumi i komunikimit", "Multipleksimi", "Enkodimi"],
  a: [0, 2],
  eli5: "Çdo bisedë ka dikë që flet, dikë që dëgjon dhe një «rrugë» mes tyre. Cilat janë dy prej tyre këtu?",
  why: "Elementet e komunikimit janë burimi (dërguesi), destinacioni (marrësi) dhe kanali (mediumi). Përshkallëzimi është cilësi e rrjetit, ndërsa multipleksimi dhe enkodimi janë procese.",
  src: ["P3", "P13"]
},
{
  id: "b31", t: "bazat", type: "match",
  q: "Përputhni karakteristikat e arkitekturës së rrjetit me përkufizimet. (Jo të gjitha opsionet mund të përdoren)",
  items: [
    { t: "Kufizon ndikimin e dështimeve hardware ose software dhe ofron mekanizma të rikuperimit", a: "Toleranca ndaj dështimeve" },
    { t: "Mbështet zgjerimin e infrastrukturës së rrjetit për përdoruesit dhe aplikacionet e reja", a: "Përshkallëzimi" },
    { t: "Siguron një nivel konsistent të shpërndarjes së të dhënave, pa ndërprerje, për të mbështetur përdoruesit", a: "Cilësia e Shërbimit" },
    { t: "Mbron informacionet kritike dhe konfidenciale të biznesit nga vjedhja ose modifikimi", a: "Siguria" }
  ],
  choices: ["Konvergjenca", "Përshkallëzimi", "Siguria", "Toleranca ndaj dështimeve", "Cilësia e Shërbimit"],
  eli5: "Lidh çdo përshkrim me «superfuqinë» e rrjetit që i përket.",
  why: "Toleranca = vazhdon punën kur prishet diçka. Përshkallëzimi = rritet lehtë. QoS = shërbim i qëndrueshëm, pa ndërprerje. Siguria = mbron të dhënat. Konvergjenca (zë + video + të dhëna në një rrjet) mbetet e papërdorur.",
  src: ["P4"]
},
{
  id: "b32", t: "bazat", type: "match",
  q: "Kërcënimet ndaj sigurisë së rrjetit mund të klasifikohen si siguri e infrastrukturës së rrjetit ose siguri e përmbajtjes. Klasifikoni kërcënimet.",
  items: [
    { t: "Një punonjës heq nga priza një pajisje të rëndësishme rrjeti", a: "Siguria e infrastrukturës" },
    { t: "Një punonjës i pakënaqur ndryshon informacione në një bazë të dhënash të konsumatorit", a: "Siguria e përmbajtjes" },
    { t: "Ndërtuesit gabimisht presin një kabëll rrjeti gjatë gërmimeve", a: "Siguria e infrastrukturës" },
    { t: "Një konkurent akseson informacione sensitive nëpërmjet një rrjeti wireless të pasigurt", a: "Siguria e përmbajtjes" },
    { t: "Një sekretare dërgon informacione konfidenciale në përgjigje të një email-i që në mënyrë false duket sikur ka ardhur nga shefi", a: "Siguria e përmbajtjes" },
    { t: "Një hacker lidhet me një pajisje rrjeti dhe ndryshon parametrat në software-in e menaxhimit të saj", a: "Siguria e infrastrukturës" }
  ],
  choices: ["Siguria e infrastrukturës", "Siguria e përmbajtjes"],
  eli5: "A po dëmtohet vetë «rruga dhe makinat» e rrjetit (infrastruktura), apo «pakot» që kalojnë në të (përmbajtja)?",
  why: "Infrastruktura = pajisjet fizike, kabllot dhe konfigurimi i tyre (heqja nga priza, prerja e kabllit, ndryshimi i konfigurimit të pajisjes). Përmbajtja = vetë informacioni (ndryshimi i bazës së të dhënave, vjedhja e të dhënave, phishing).",
  src: ["P4"]
},
{
  id: "b33", t: "bazat", type: "multi",
  q: "Për cilat arsye, komunikimi i të dhënave në bazë të teknologjisë packet-switched connectionless u bë i përdorshëm në mënyrë masive? (Zgjidh dy)",
  o: [
    "Paketat e të dhënave mund të udhëtojnë në shumë rrugë të rrjetit në të njëjtën kohë",
    "Mundet që në mënyrë të shpejtë t'i përshtatet humbjes apo ndërprerjes momentale së komunikimit të të dhënave",
    "Lejon faturimin e rrjetit vetëm për sasinë e kohës që lidhja e komunikimit është përdorur",
    "Kërkon që të vendoset një kanal ose rrugë (circuit) midis hostit burim dhe atij destinacion përpara se të dhënat të fillojnë të transferohen"
  ],
  a: [0, 1],
  eli5: "Pse «letrat e vogla që gjejnë vetë rrugën» fituan ndaj «linjës telefonike të rezervuar»?",
  why: "Packet-switched: paketat ndjekin rrugë të ndryshme njëkohësisht dhe, nëse një rrugë bie, gjejnë një tjetër. Faturimi sipas kohës dhe rezervimi i një qarku përpara dërgimit janë veti të circuit-switched. Version me «Zgjidh dy» i pyetjes b18.",
  src: ["P13"]
},
{
  id: "b34", t: "bazat",
  q: "Duke marrë parasysh kriterin e sasisë dhe shpejtësisë së transmetimit të të dhënave, cila media komunikimi është më e preferueshme, pra më e shpejtë?",
  o: ["Fibra optike", "Transmetimi wireless", "Kablli i bakrit", "Të gjitha kanë të njëjtën shpejtësi"],
  a: 0, fixed: true,
  eli5: "Cili «tub» mban më shumë të dhëna në sekondë: drita në xham, valët në ajër apo rryma në bakër?",
  why: "Fibra optike ka bandwidth-in më të madh dhe humbje më të vogla. Bakri vjen i dyti, wireless është zakonisht më i ngadalti. Pyetja e kundërt (më e ngadalta) është b14.",
  src: ["P13"]
},
{
  id: "b35", t: "bazat",
  q: "Cila organizatë është përgjegjëse për zhvillimin e standardeve të Internetit, si dokumentet RFC?",
  o: ["ISO", "ITU", "IETF", "IEEE"],
  a: 2,
  eli5: "Kush i shkruan «rregullat e lojës» të Internetit (TCP, HTTP, DNS) në dokumente të quajtura RFC?",
  why: "IETF (Internet Engineering Task Force) zhvillon standardet e Internetit dhe i publikon si RFC (Request for Comments). ISO bëri modelin OSI, ITU merret me telekomunikacionin, IEEE me standardet e LAN-it si Ethernet (802.3) dhe Wi-Fi (802.11).",
  src: ["P13"]
},
{
  id: "b36", t: "bazat",
  q: "Një rrjet vazhdon të funksionojë edhe pse një lidhje ose një pajisje është prishur, sepse ekzistojnë rrugë alternative. Cila karakteristikë e rrjetit realizohet në këtë mënyrë?",
  o: ["Siguria (security)", "Cilësia e shërbimit (QoS)", "Toleranca ndaj dështimeve (fault tolerance)", "Shkallëzueshmëria (scalability)"],
  a: 2,
  eli5: "Rruga kryesore u mbyll, por makinat vazhdojnë nga një rrugë anësore. Si quhet kjo «superfuqi»?",
  why: "Toleranca ndaj dështimeve (fault tolerance) do të thotë që rrjeti mbijeton kur prishet diçka, falë rrugëve rezervë (redundancës). Shkallëzueshmëria ka të bëjë me rritjen, QoS me prioritetet, siguria me mbrojtjen.",
  src: ["P13"]
},
{
  id: "b37", t: "bazat",
  q: "Si quhet tendenca që punonjësit të përdorin pajisjet e tyre personale (laptop, telefon, tablet) për të aksesuar burimet e rrjetit të organizatës?",
  o: ["Cloud Computing", "BYOD (Bring Your Own Device)", "Online collaboration", "Rrjet konvergjues"],
  a: 1,
  eli5: "«Sille telefonin tënd në punë dhe puno me të.» Si quhet kjo?",
  why: "BYOD = Bring Your Own Device: punonjësit përdorin pajisjet e veta për punë. Cloud computing = shërbime në internet, online collaboration = puna e përbashkët në distancë, rrjet konvergjues = zë, video dhe të dhëna në të njëjtin rrjet.",
  src: ["P13"]
},
{
  id: "b38", t: "bazat",
  q: "Cila komandë shfaq konfigurimin bazë IP të kompjuterit?",
  o: ["ping", "nslookup", "ipconfig", "tracert"],
  a: 2,
  eli5: "Dua të shoh adresën IP, maskën dhe gateway-n e kompjuterit tim. Çfarë shkruaj në Command Prompt?",
  why: "ipconfig (në Windows; ifconfig/ip në Linux) shfaq adresën IP, subnet mask dhe default gateway. ping teston lidhjen me një host, nslookup pyet DNS-në për një emër, tracert tregon rrugën (hop-et) deri te destinacioni.",
  src: ["P13"]
}
);
