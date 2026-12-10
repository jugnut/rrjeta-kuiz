// Kuizi 2, pjesa e dytë: shtresa Transport (TCP, UDP, portat, socket-et, seq/ack).
(function () {
  var SCENARIO_A = "Hosti A dhe Hosti B komunikojnë me TCP. Hosti A dërgon 3 segmente te hosti B: segmenti i parë ka 20 bytes të dhëna, i dyti 55 bytes dhe i treti 100 bytes. Hosti B dërgon ACK sa herë i mbërrin një segment. (Numri sekuencial i parë merret 1.)";
  var SEQ_ELI5 = "Numri sekuencial = «numri i faqes» ku fillon ky segment. ACK = «numri i faqes që pres të më vijë më pas».";

  window.QUESTIONS.push(
  {
    id: "t01", t: "transport",
    q: "Cila është një karakteristikë e rëndësishme e UDP?",
    en: "Which is an important characteristic of UDP?",
    o: ["Njoftim (acknowledgment) për të dhënat e dërguara", "Vonesë minimale për dërgimin e të dhënave", "Besueshmëri e lartë për dërgesat", "Radhë e njëjtë për të dhënat e dërguara"],
    a: 1,
    eli5: "UDP i hedh të dhënat pa pyetur nëse arritën. Çfarë fiton nga kjo?",
    why: "UDP nuk ka ACK, ritransmetim apo renditje, ndaj është i shpejtë me vonesë minimale (mirë për video, lojëra, DNS). Njoftimi, besueshmëria dhe renditja janë tipare të TCP.",
    src: ["P5", "P6", "P7", "P8", "P9", "P10"]
  },
  {
    id: "t02", t: "transport", fixed: true,
    q: "Me enkapsulimin e të dhënave TCP/IP, cili rang i numrave të portave identifikon të gjithë aplikacionet e mirënjohura?",
    en: "With TCP/IP data encapsulation, which range of port numbers identifies all well-known applications?",
    o: ["0 deri 255", "0 deri 1023", "256 deri 1022", "1024 deri 2047", "49153 deri 65535"],
    a: 1,
    eli5: "Portat e «famshme» (80 web, 53 DNS, 25 email) janë të gjitha nën një numër. Deri ku?",
    why: "Portat 0–1023 janë well-known (HTTP 80, HTTPS 443, DNS 53, FTP 20/21...). 1024–49151 janë të regjistruara, 49152–65535 janë dinamike/private (ato që zgjedh klienti).",
    src: ["P5", "P6", "P7", "P8", "P9", "P10"]
  },
  {
    id: "t03", t: "transport",
    q: "Pse përdoret kontrolli i rrjedhës për transferimin e të dhënave TCP?",
    en: "Why is flow control used for TCP data transfer?",
    o: [
      "Për të sinkronizuar shpejtësinë e pajisjeve për të dhënat e dërguara",
      "Për të parandaluar që marrësi të bllokohet (mbingarkohet) nga fluksi i të dhënave që vijnë",
      "Për të sinkronizuar madhësinë e dritares në server",
      "Për të thjeshtuar transferimin e të dhënave te shumë hoste"
    ],
    a: 1,
    eli5: "Nëse dikush të hedh topa më shpejt se sa mund t'i kapësh, çfarë bën? I thua «më ngadalë!». Pse e bën TCP këtë?",
    why: "Kontrolli i rrjedhës (me window size) siguron që dërguesi të mos dërgojë më shumë se sa marrësi mund të përpunojë. Nuk sinkronizon shpejtësinë e pajisjeve dhe nuk ka të bëjë me shumë hoste.",
    src: ["P5", "P6", "P7", "P8", "P9", "P10"]
  },
  {
    id: "t04", t: "transport",
    q: "Cili informacion gjendet si në header-in TCP, ashtu edhe në atë UDP?",
    en: "Which information is found in both the TCP and UDP header information?",
    o: ["Sekuencimi (numri sekuencial)", "Kontrolli i rrjedhës", "Acknowledgments", "Burimi dhe destinacioni (portat)"],
    a: 3,
    eli5: "UDP ka header shumë të vogël. Çfarë duhet patjetër të ketë edhe ai, që të dihet për cilin program është?",
    why: "Të dy kanë portën burim dhe destinacion (dhe checksum/gjatësi). Numri sekuencial, ACK dhe kontrolli i rrjedhës janë vetëm në TCP.",
    src: ["P5", "P6", "P7", "P10"]
  },
  {
    id: "t05", t: "transport",
    q: "Gjatë një sesioni komunikimi TCP, nëse paketat arrijnë në destinacion jashtë radhe, çfarë ndodh me mesazhin origjinal?",
    en: "During a TCP communication session, if the packets arrive at the destination out of order, what will happen to the original message?",
    o: ["Paketat nuk dërgohen", "Paketat ritransmetohen nga burimi", "Paketat dërgohen dhe riasemblohen në destinacion", "Paketat dërgohen dhe nuk riasemblohen"],
    a: 2,
    eli5: "Faqet e librit të arrijnë të përziera, por kanë numra. Çfarë bën?",
    why: "TCP përdor numrat sekuencialë për t'i renditur segmentet në destinacion. Ritransmetimi ndodh vetëm kur diçka humbet, jo kur vjen jashtë radhe.",
    src: ["P5", "P6", "P7", "P9", "P10"]
  },
  {
    id: "t06", t: "transport",
    q: "Pasi një web browser bën një kërkesë te një web server që e pret te një portë standarde, cili do të jetë numri i portës burim në header-in TCP të përgjigjes nga serveri?",
    en: "After a web browser makes a request to a web server that is listening to the standard port, what will be the source port number in the TCP header of the response from the server?",
    o: ["53", "80", "1024", "1728"],
    a: 1, fixed: true,
    eli5: "Serveri web «banon» në portën 80. Kur të përgjigjet, nga cila portë shkruan?",
    why: "Serveri web dëgjon në portën 80 (HTTP). Në përgjigje, porta burim është 80 dhe porta destinacion është porta e rastësishme e browser-it. 53 është DNS.",
    src: ["P5", "P6", "P7", "P10"]
  },
  {
    id: "t07", t: "transport",
    q: "Duke ju referuar figurës, cili është numri i konfirmimit (acknowledgment number) që duhet të dërgohet nga marrësi?",
    en: "Refer to the exhibit. What is the acknowledgment number to be sent by the receiver?",
    img: "img/ack.jpg",
    cap: "Dërguesi dërgon 1–6, marrësi i merr të gjitha 1–6 dhe dërgon ACK.",
    o: ["4", "7", "9", "12", "5", "6"],
    a: 1,
    eli5: "Ke marrë faqet 1 deri 6. Cilën faqe i thua të ta dërgojë më pas?",
    why: "ACK në TCP tregon numrin e radhës që marrësi PRET më pas. Pasi mori 1–6, pret 7.",
    src: ["P5", "P9", "P10"]
  },
  {
    id: "t08", t: "transport", type: "multi",
    q: "Cilat janë dy karakteristikat e UDP? (Zgjidh dy)",
    o: ["Ngarkesë e vogël (overhead i vogël)", "Connectionless", "Kontrolli i rrjedhës", "Connection-oriented", "Sekuencimi dhe njoftimi"],
    a: [0, 1],
    eli5: "UDP është «i lehtë» dhe nuk «telefonon» para se të dërgojë. Cilat dy fjalë e përshkruajnë?",
    why: "UDP ka header të vogël (8 bytes) dhe është connectionless (pa handshake). Kontrolli i rrjedhës, connection-oriented dhe sekuencimi me ACK janë të TCP.",
    src: ["P7", "P11"]
  },
  {
    id: "t09", t: "transport",
    q: "Cilat janë dy karakteristikat e User Datagram Protocol (UDP)?",
    en: "What are two features of the User Datagram Protocol (UDP)?",
    o: ["Kontrolli i rrjedhës dhe connectionless", "Connectionless dhe ngarkesë e vogël (low overhead)", "Connection-oriented dhe kontrolli i rrjedhës", "Sekuencimi dhe njoftimet (acknowledgements)"],
    a: 1,
    eli5: "Cili çift i ka të dyja tiparet e UDP, pa asnjë tipar të TCP?",
    why: "UDP = connectionless + overhead i vogël. Çdo çift tjetër ka të paktën një tipar të TCP (kontroll rrjedhe, connection-oriented, sekuencim).",
    src: ["P6", "P10"]
  },
  {
    id: "t10", t: "transport",
    q: "Cili mekanizëm përdoret nga TCP për të siguruar kontrollin e rrjedhës ndërkohë që segmentet udhëtojnë nga burimi në destinacion?",
    en: "What mechanism is used by TCP to provide flow control as segments travel from source to destination?",
    o: ["Numrat sekuencialë", "Vendosja e sesionit", "Madhësia e dritares (window size)", "Njoftimi (acknowledgments)"],
    a: 2,
    eli5: "Marrësi i thotë dërguesit: «më dërgo vetëm kaq sa më nxë tasi». Si quhet ky «tas»?",
    why: "Window size tregon sa bytes mund të dërgohen pa pritur ACK. Marrësi e zvogëlon ose e rrit për të kontrolluar shpejtësinë. Numrat sekuencialë rendisin, ACK konfirmon, sesioni hapet me handshake.",
    src: ["P6", "P7", "P10"]
  },
  {
    id: "t11", t: "transport",
    q: "Çfarë përzgjidhet në mënyrë dinamike nga hosti burim kur dërgon të dhënat?",
    en: "What is dynamically selected by the source host when forwarding data?",
    o: ["Porta burim", "Adresa logjike destinacion", "Adresa fizike burim", "Adresa e default gateway"],
    a: 0,
    eli5: "Kur hap një faqe, kompjuteri yt zgjedh vetë një numër porte të rastësishëm për veten. Cila është kjo?",
    why: "Klienti zgjedh një portë burim të rastësishme (dinamike, p.sh. 51000). IP e destinacionit vjen nga DNS, MAC-u është i fiksuar në kartë, gateway-i konfigurohet (ose vjen nga DHCP).",
    src: ["P6", "P7", "P10"]
  },
  {
    id: "t12", t: "transport", type: "multi",
    q: "Cilat janë tre funksione që e bëjnë TCP të besueshëm dhe të gjurmojë me saktësi transmetimin e të dhënave nga burimi në destinacion? (Zgjidh tre)",
    o: ["Kontrolli i rrjedhës", "Vendosja e sesioneve", "Numërimi dhe sekuencimi", "Enkapsulimi", "Shërbimi connectionless", "Dërgimi me përpjekjen më të mirë (best effort)"],
    a: [0, 1, 2],
    eli5: "Çfarë bën TCP që UDP s'e bën, për të qenë i sigurt që gjithçka arrin?",
    why: "TCP hap sesion (3-way handshake), numëron dhe rendit segmentet, dhe kontrollon rrjedhën. Enkapsulimin e bëjnë të gjitha shtresat, ndërsa connectionless dhe best effort janë tipare të UDP/IP.",
    src: ["P6", "P7"]
  },
  {
    id: "t13", t: "transport",
    q: "Cilat karakteristika i lejojnë TCP të gjurmojë me besueshmëri dhe saktësi transmetimin e të dhënave nga burimi në destinacion?",
    en: "Which features allow TCP to reliably and accurately track the transmission of data from source to destination?",
    o: ["Kontrolli i rrjedhës dhe sekuencimi", "Shërbimet connectionless", "Enkapsulimi", "Dërgimi best effort"],
    a: 0,
    eli5: "Cili opsion ka vetëm tipare të TCP?",
    why: "Kontrolli i rrjedhës dhe sekuencimi janë mekanizmat e besueshmërisë së TCP. Connectionless dhe best effort janë të kundërtat, enkapsulimi është i përgjithshëm.",
    src: ["P10"]
  },
  {
    id: "t14", t: "transport",
    q: "Cili nga parametrat e mëposhtëm përcakton sasinë e të dhënave që mund të dërgojë një host burim përpara se të marrë një njoftim konfirmimi ACK nga hosti destinacion?",
    o: ["Segment Size", "Bandwidth", "Window Size", "Sequence Number"],
    a: 2,
    eli5: "Sa mund të dërgosh «në një frymë» para se të presësh «e mora»?",
    why: "Window size = sasia e të dhënave që mund të dërgohen pa pritur ACK. Bandwidth është kapaciteti i lidhjes, sequence number tregon pozicionin, segment size është madhësia e një segmenti.",
    src: ["P8", "P9"]
  },
  {
    id: "t15", t: "transport",
    q: "Një host klient (web browser) me portë 51000 dhe adresë IP 192.168.10.20 kërkon nga serveri DNS lokal me adresë 192.168.0.5 të kryejë address resolution të një faqeje web. Për KËRKESËN e klientit, cili pohim është i saktë?",
    o: [
      "Socket burim është 192.168.10.20:51000 dhe socket destinacion 192.168.0.5:53",
      "Socket burim është 192.168.0.5:43 dhe socket destinacion 192.168.10.20:51000",
      "Socket burim është 192.168.0.5:53 dhe socket destinacion 192.168.10.20:51000",
      "Socket burim është 192.168.10.20:51000 dhe socket destinacion 192.168.0.5:80"
    ],
    a: 0,
    eli5: "Socket = IP + portë. Klienti po «shkruan» te serveri DNS. Kush është dërguesi dhe në cilën portë dëgjon DNS-i?",
    why: "Kërkesa shkon nga klienti (192.168.10.20:51000) te serveri DNS (192.168.0.5, porta 53). Porta 80 është HTTP, jo DNS. Opsionet me burim 192.168.0.5 përshkruajnë përgjigjen, jo kërkesën.",
    src: ["P8"]
  },
  {
    id: "t16", t: "transport",
    q: "Një host klient (web browser) me portë 51000 dhe adresë IP 192.168.10.20 kërkon nga serveri DNS lokal me adresë 192.168.0.5 të kryejë address resolution. Për PËRGJIGJEN e serverit DNS, cili pohim është i saktë?",
    o: [
      "Socket burim është 192.168.0.5:53 dhe socket destinacion 192.168.10.20:51000",
      "Socket burim është 192.168.10.20:51000 dhe socket destinacion 192.168.0.5:53",
      "Socket burim është 192.168.0.5:80 dhe socket destinacion 192.168.10.20:51000",
      "Socket burim është 192.168.0.5:53 dhe socket destinacion 192.168.10.20:80"
    ],
    a: 0,
    eli5: "Tani serveri DNS i kthen përgjigje klientit. Thjesht ktheji anët e kërkesës.",
    why: "Përgjigja vjen nga serveri DNS (192.168.0.5:53) te klienti, në portën që ai përdori (192.168.10.20:51000). Opsioni b është kërkesa, jo përgjigja. 80 është HTTP, jo DNS.",
    src: ["P9"]
  },
  {
    id: "t17", t: "transport", fixed: true,
    q: "Në procesin e përfundimit të komunikimit midis dy hosteve (TCP), cila është radha e dërgimit të mesazheve?",
    o: ["FIN, FIN, ACK, ACK", "FIN, ACK, ACK, FIN", "ACK, FIN, ACK, FIN", "FIN, ACK, FIN, ACK"],
    a: 3,
    eli5: "Mbyllja e bisedës: «Mbarova» → «OK» → «Edhe unë mbarova» → «OK».",
    why: "Mbyllja TCP ka 4 hapa: A dërgon FIN, B kthen ACK, B dërgon FIN-in e vet, A kthen ACK. Çdo FIN konfirmohet me një ACK.",
    src: ["P8", "P13"]
  },
  {
    id: "t18", t: "transport", fixed: true,
    q: "Në procesin e fillimit të komunikimit midis dy hosteve (TCP), cila është radha e dërgimit të mesazheve?",
    o: ["ACK, SYN, ACK, SYN", "SYN, ACK, ACK, SYN", "ACK, SYN, SYN, ACK", "SYN, ACK, SYN, ACK"],
    a: 3,
    eli5: "Fillimi i bisedës: «Përshëndetje» → «Të dëgjova» + «Përshëndetje edhe ty» → «Të dëgjova».",
    why: "3-way handshake: klienti SYN, serveri SYN+ACK, klienti ACK. Kur shkruhen si 4 mesazhe të veçanta (siç i do ky kuiz), radha është SYN, ACK, SYN, ACK (ACK dhe SYN i serverit në praktikë dërgohen bashkë).",
    src: ["P9"]
  },
  {
    id: "t19", t: "transport",
    q: "Segmentet e të njëjtit komunikim mund të rutohen në rrugë ose path-e të ndryshme:",
    o: ["Vetëm në TCP", "Vetëm në UDP", "Në asnjë prej tyre", "Edhe në TCP, edhe në UDP"],
    a: 3,
    eli5: "Rrugën e zgjedh router-i (IP), jo TCP apo UDP. A mund të marrin rrugë të ndryshme paketat e të dyve?",
    why: "Routing-u bëhet nga shtresa Network (IP), e cila e trajton çdo paketë veçmas, pavarësisht nëse mbart TCP apo UDP. Kështu që në të dy rastet paketat mund të marrin rrugë të ndryshme. TCP thjesht i rirendit në fund.",
    src: ["P8", "P9"]
  },
  {
    id: "t20", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Cili është numri sekuencial i segmentit të dytë që hosti A dërgon te hosti B?",
    o: ["21", "31", "41", "51"],
    a: 0,
    eli5: SEQ_ELI5,
    why: "Segmenti 1 mbulon bytes 1–20. Segmenti 2 fillon te byte-i tjetër: 1 + 20 = 21.",
    src: ["P8", "P13"]
  },
  {
    id: "t21", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Cili është numri sekuencial i segmentit të tretë që hosti A dërgon te hosti B?",
    o: ["66", "76", "86", "96"],
    a: 1,
    eli5: SEQ_ELI5,
    why: "Segmenti 2 fillon te 21 dhe ka 55 bytes (21–75). Segmenti 3 fillon te 21 + 55 = 76.",
    src: ["P8", "P13"]
  },
  {
    id: "t22", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Cili është numri i konfirmimit (acknowledgment number) që hosti B dërgon te hosti A për të konfirmuar marrjen e segmentit të parë?",
    o: ["51", "41", "31", "21"],
    a: 3,
    eli5: SEQ_ELI5,
    why: "B mori bytes 1–20 dhe pret byte-in 21, prandaj ACK = 21.",
    src: ["P8", "P13"]
  },
  {
    id: "t23", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Cili është numri i konfirmimit që hosti B dërgon te hosti A për të konfirmuar marrjen e segmentit të dytë?",
    o: ["76", "96", "66", "86"],
    a: 0,
    eli5: SEQ_ELI5,
    why: "B ka marrë bytes 1–75 dhe pret 76, prandaj ACK = 76.",
    src: ["P8", "P13"]
  },
  {
    id: "t24", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Cili është numri i konfirmimit që hosti B dërgon te hosti A për të konfirmuar marrjen e segmentit të tretë?",
    o: ["146", "156", "166", "176"],
    a: 3,
    eli5: SEQ_ELI5,
    why: "Segmenti 3 mbulon 76–175 (100 bytes). B pret 176, prandaj ACK = 176.",
    src: ["P8", "P13"]
  },
  {
    id: "t25", t: "transport", ctx: SCENARIO_A, fixed: true,
    q: "Supozojmë që segmenti i dytë ka humbur (nuk ka mbërritur te hosti B), ndërkohë segmenti i parë dhe i tretë kanë arritur me sukses. Në njoftimin e konfirmimit që hosti B dërgon te hosti A, cili do të jetë numri i konfirmimit nëse përdoret njoftimi i pritshëm ose në seri?",
    o: ["21", "76", "176", "51"],
    a: 0,
    eli5: "Të mungon faqja 2. Edhe pse ke faqen 3, cilën faqe kërkon?",
    why: "Me ACK kumulativ (të pritshëm), B konfirmon vetëm deri te vrima e parë. Mori 1–20, pastaj mungon 21–75, prandaj ACK = 21, edhe pse segmenti 3 ka ardhur.",
    src: ["P8", "P13"]
  },
  {
    id: "t26", t: "transport", type: "fill",
    q: "Hosti A dhe Hosti B komunikojnë me TCP. Hosti A dërgon 3 segmente te hosti B: i pari 40 bytes, i dyti 35 bytes, i treti 90 bytes. Hosti B dërgon ACK sa herë i mbërrin një segment. (Numri sekuencial i parë = 1.) a) Përcaktoni numrat sekuencialë dhe numrat e konfirmimit. b) Nëse segmenti i tretë humb (1 dhe 2 arrijnë), cili është ACK-u i pritshëm?",
    blanks: [
      { label: "Seq i segmentit 1", ans: ["1"] },
      { label: "Seq i segmentit 2", ans: ["41"] },
      { label: "Seq i segmentit 3", ans: ["76"] },
      { label: "ACK për segmentin 1", ans: ["41"] },
      { label: "ACK për segmentin 2", ans: ["76"] },
      { label: "ACK për segmentin 3", ans: ["166"] },
      { label: "b) ACK kur humb segmenti 3", ans: ["76"] }
    ],
    eli5: "Numëro bytes si faqe libri: segmenti 1 zë faqet 1–40, segmenti 2 vazhdon nga 41... ACK = faqja e radhës që pret.",
    why: "Seq: 1, 1+40 = 41, 41+35 = 76. ACK: 41, 76, 76+90 = 166. Nëse humb segmenti 3, B ka marrë 1–75 dhe pret 76, ndaj ACK = 76.",
    src: ["P9"]
  },
  {
    id: "t27", t: "transport", type: "fill",
    q: "Hosti B ka marrë tashmë të gjitha bytes deri në byte-n 60 nga hosti A. Hosti A dërgon 2 segmente të tjera: 40 dhe 20 bytes të dhëna. Në segmentin e parë, numri sekuencial është 61, porta burim 405, porta destinacion 80. Hosti B dërgon ACK sa herë i mbërrin një segment. a) Për segmentin e dytë të hostit A: numri sekuencial, porta burim, porta destinacion? b) Për ACK-un e B-së për segmentin e parë: numri i konfirmimit, porta burim, porta destinacion?",
    blanks: [
      { label: "a) Seq i segmentit 2", ans: ["101"] },
      { label: "a) Porta burim", ans: ["405"] },
      { label: "a) Porta destinacion", ans: ["80"] },
      { label: "b) Numri i konfirmimit", ans: ["101"] },
      { label: "b) Porta burim", ans: ["80"] },
      { label: "b) Porta destinacion", ans: ["405"] }
    ],
    eli5: "Segmenti 1 zë bytes 61–100. Segmenti 2 fillon pas tij. Kur B përgjigjet, portat ndërrojnë vendet.",
    why: "Segmenti 1: 61–100 (40 bytes), ndaj segmenti 2 ka seq 101, me të njëjtat porta (405 → 80). ACK-u i B-së për segmentin 1 është 101 (byte-i që pret), dhe vjen nga porta 80 te porta 405.",
    src: ["P11"]
  },
  {
    id: "t28", t: "transport", type: "match",
    q: "Bashkoni karakteristikat me protokollin përkatës që i ka këto karakteristika.",
    items: [
      { t: "I besueshëm", a: "TCP" },
      { t: "Nuk ka kontroll të trafikut", a: "UDP" },
      { t: "Ridërgon gjithçka për të cilat nuk ka marrë një njoftim konfirmimi", a: "TCP" },
      { t: "Jo i besueshëm", a: "UDP" },
      { t: "Connectionless", a: "UDP" },
      { t: "Connection-oriented", a: "TCP" }
    ],
    choices: ["TCP", "UDP"],
    eli5: "TCP = postë rekomande (me firmë, me lidhje). UDP = kartolinë (e hedh dhe shpreson).",
    why: "TCP është i besueshëm, connection-oriented dhe ridërgon çfarë s'është konfirmuar. UDP është jo i besueshëm, connectionless dhe nuk ka kontroll rrjedhe/trafiku.",
    src: ["P12"]
  },
  {
    id: "t29", t: "transport",
    q: "Cili nga protokollet e mëposhtme funksionon në shtresën Transport?",
    o: ["TCP", "IP", "Ethernet", "HTTP"],
    a: 0,
    eli5: "Kush e çon mesazhin nga programi te programi: TCP, IP, Ethernet apo HTTP?",
    why: "TCP (dhe UDP) janë protokollet e shtresës Transport. IP është në Network, Ethernet në Data Link/Physical, HTTP në Application.",
    src: ["P13"]
  },
  {
    id: "t30", t: "transport",
    q: "Cili mekanizëm i TCP siguron që të dhënat e humbura të dërgohen përsëri?",
    o: ["Kontrolli i aksesit në media", "Adresat IP të burimit dhe të destinacionit", "Numrat e portave", "Konfirmimet (ACK) dhe ritransmetimi"],
    a: 3,
    eli5: "Si e kupton dërguesi që letra humbi? Marrësi s'i thotë «e mora», kështu që e dërgon prapë.",
    why: "TCP numëron bytes me numra sekuencialë dhe pret ACK. Nëse ACK-u nuk vjen brenda kohës, segmenti ritransmetohet. Aksesi në media është punë e Data Link, adresat IP e Network-ut, portat identifikojnë aplikacionet.",
    src: ["P13"]
  },
  {
    id: "t31", t: "transport",
    q: "Një aplikacion transmeton audio live; humbja e një pakete të vogël është më pak e rëndësishme se vonesa. Cili protokoll transporti është më i përshtatshëm dhe pse?",
    o: [
      "TCP, sepse përdor header më të vogël se UDP",
      "UDP, sepse ka vonesë minimale dhe nuk ritransmeton paketat e humbura",
      "TCP, sepse garanton që të gjitha paketat arrijnë, pa marrë parasysh vonesën",
      "UDP, sepse kërkon konfirmim për çdo paketë"
    ],
    a: 1,
    eli5: "Në një telefonatë live, më mirë humb një rrokje sesa të presësh 2 sekonda që të vijë prapë.",
    why: "UDP është connectionless, pa ACK dhe pa ritransmetim, prandaj ka vonesë minimale, ideal për audio/video live. TCP ka header më të madh (20 bytes kundrejt 8), dhe ritransmetimi i tij shton vonesë. UDP nuk kërkon konfirmime.",
    src: ["P13"]
  }
  );
})();
