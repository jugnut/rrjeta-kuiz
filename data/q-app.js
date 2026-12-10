// Kuizi 2, pjesa e parë: shtresa Application (HTTP, DNS, DHCP, FTP, email, client-server, P2P).
window.QUESTIONS.push(
{
  id: "a01", t: "app",
  q: "Cili protokoll i shtresës Application përdoret përgjithësisht për transferimin e file-ve midis një client dhe një server?",
  en: "What application layer protocol is commonly used to support file transfers between a client and a server?",
  o: ["HTML", "HTTP", "FTP", "Telnet"],
  a: 2,
  eli5: "Cili protokoll ka fjalën «File» në emër dhe shërben për të çuar file?",
  why: "FTP = File Transfer Protocol (portat 20/21). HTTP shërben për faqe web, HTML është gjuha e faqeve (jo protokoll), Telnet është për akses në distancë.",
  src: ["P5", "P6", "P7", "P10"]
},
{
  id: "a02", t: "app",
  q: "Cilët tre protokolle operojnë në shtresën Application të modelit OSI?",
  en: "What three protocols operate at the Application layer of the OSI model?",
  o: ["ARP, DNS, TCP", "TPS, TCP, IP", "SMTP, HTTP, POP", "ICMP, POP, TCP"],
  a: 2,
  eli5: "Gjej grupin ku të tre protokollet janë «programe që përdor njeriu» (email, web).",
  why: "SMTP (dërgim email), HTTP (web) dhe POP (marrje email) janë të gjithë Application. TCP është Transport, IP dhe ICMP janë Network, ARP lidh IP me MAC.",
  src: ["P5", "P10"]
},
{
  id: "a03", t: "app", type: "multi",
  q: "Cilat janë protokollet që operojnë në shtresën Application të modelit OSI? (Zgjidh tre)",
  o: ["ARP", "PPP", "ICMP", "DNS", "SMTP", "POP"],
  a: [3, 4, 5],
  eli5: "Cilat tre protokolle i përdorin direkt programet (emri i faqes, email)?",
  why: "DNS, SMTP dhe POP janë protokolle Application. ARP dhe PPP janë në nivelin e lidhjes (Data Link), ICMP është në Network (p.sh. ping).",
  src: ["P6", "P7"]
},
{
  id: "a04", t: "app",
  q: "Cili është shërbimi i automatizuar që përputh emrat e burimeve me adresën IP?",
  en: "What is the automated service that matches resource names with the required IP address?",
  o: ["DNS", "HTML", "SSH", "Telnet", "SMTP", "FQDN"],
  a: 0,
  eli5: "Ti shkruan «google.com», kompjuteri ka nevojë për numrin. Kush e përkthen?",
  why: "DNS (Domain Name System, porta 53) kthen emrat në adresa IP. FQDN është vetë emri i plotë (p.sh. www.google.com.), jo shërbimi. SSH dhe Telnet janë akses në distancë, SMTP është email.",
  src: ["P5", "P6", "P7", "P10"]
},
{
  id: "a05", t: "app",
  q: "Një administrator rrjeti po zgjidh problemin e aksesit të dështuar në www.cisco.com. Kur shkruan adresën IP të web serverit në browser, faqja hapet me sukses. Cili protokoll i shtresës Application është përgjegjës për dështimin?",
  en: "A network administrator is troubleshooting failed access to www.cisco.com. Typing the IP address of the web server into the browser successfully brings up the web page. What application layer protocol is responsible for the failure?",
  o: ["DHCP", "DNS", "CDP", "SSL"],
  a: 1,
  eli5: "Me numër hapet, me emër jo. Kush e ka për detyrë të kthejë emrin në numër?",
  why: "Nëse faqja hapet me IP por jo me emër, rrjeti punon, por përkthimi emër → IP dështon, pra problemi është DNS. DHCP jep IP, CDP zbulon pajisje Cisco, SSL enkripton.",
  src: ["P5", "P10"]
},
{
  id: "a06", t: "app",
  q: "Cili protokoll i shtresës Application përputhet korrekt me funksionin korrespondues?",
  en: "Which application layer protocol correctly matches a corresponding function?",
  o: [
    "DNS i cakton në mënyrë dinamike adresat IP hosteve",
    "POP dërgon email nga client-i te serveri i email-it",
    "SMTP mbështet file sharing",
    "Telnet ofron një lidhje virtuale për aksesin në distancë"
  ],
  a: 3,
  eli5: "Gjej çiftin «protokoll → punë» që është i saktë.",
  why: "Telnet jep akses në distancë (porta 23, pa enkriptim). DHCP (jo DNS) cakton IP, SMTP (jo POP) dërgon email te serveri, dhe SMTP nuk ka lidhje me file sharing.",
  src: ["P5", "P10"]
},
{
  id: "a07", t: "app", type: "multi",
  q: "Cili nga protokollet e shtresës Application përputhet korrekt me funksionin korrespondues? (Zgjidh dy)",
  o: [
    "HTTP transferon të dhënat nga një web server te një client",
    "Telnet ofron një lidhje virtuale për aksesin në distancë",
    "DNS i cakton në mënyrë dinamike adresat IP hosteve",
    "POP dërgon email nga client-i te serveri",
    "SMTP mbështet file sharing"
  ],
  a: [0, 1],
  eli5: "Dy çifte janë të sakta. Kujdes: kush jep IP, kush dërgon email?",
  why: "HTTP sjell faqet web nga serveri te klienti, Telnet jep akses në distancë. IP-të dinamike i jep DHCP, email-in nga klienti te serveri e dërgon SMTP, ndërsa POP e shkarkon nga serveri.",
  src: ["P6", "P7"]
},
{
  id: "a08", t: "app",
  q: "Cila është karakteristika e aplikacioneve peer-to-peer?",
  en: "What is the property of peer-to-peer applications?",
  o: [
    "Sillen si client dhe server brenda të njëjtit komunikim",
    "Kërkojnë administrim të centralizuar të llogarive",
    "Kërkojnë lidhje fizike direkte midis pajisjeve",
    "Asnjëra nga të mësipërmet"
  ],
  a: 0, fixed: true,
  eli5: "Në peer-to-peer (si torrent-et) çdo kompjuter edhe jep, edhe merr. Si përshkruhet kjo?",
  why: "Në P2P çdo pajisje mund të jetë njëkohësisht client (kërkon) dhe server (jep). P2P nuk ka administrim qendror dhe nuk kërkon lidhje fizike direkte: punon mbi rrjetin normal.",
  src: ["P5", "P10"]
},
{
  id: "a09", t: "app", type: "multi",
  q: "Cilat janë tre karakteristika të aplikacioneve peer-to-peer? (Zgjidh tre)",
  o: [
    "Sillen si client dhe server brenda të njëjtit komunikim",
    "Format hibride përfshijnë direktori të centralizuara file-sh",
    "Mund të përdoren në rrjetat client-server",
    "Kërkojnë administrim të centralizuar",
    "Kërkojnë lidhje fizike direkte midis pajisjeve"
  ],
  a: [0, 1, 2],
  eli5: "Tre gjëra të vërteta për aplikacionet ku kompjuterat ndihmojnë njëri-tjetrin pa një server qendror.",
  why: "Aplikacionet P2P sillen si client dhe server, disa forma hibride kanë një direktori qendrore që tregon kush ka çfarë file, dhe mund të funksionojnë edhe brenda rrjeteve client-server. Administrimi qendror dhe lidhja fizike direkte nuk kërkohen.",
  src: ["P6"]
},
{
  id: "a10", t: "app",
  q: "Cilat janë tre karakteristika të aplikacioneve peer-to-peer?",
  o: [
    "Kërkojnë administrim të centralizuar",
    "Kërkojnë lidhje fizike direkte",
    "Nuk ndajnë burime",
    "Sillen si client/server, kanë forma hibride dhe përdoren në rrjete të ndryshme"
  ],
  a: 3,
  eli5: "Këtu të tria karakteristikat janë në një opsion të vetëm. Cili?",
  why: "Opsioni d bashkon tre karakteristikat e vërteta (client/server njëkohësisht, forma hibride, përdoren edhe në rrjete client-server). P2P nuk kërkon administrim qendror apo lidhje direkte dhe ekziston pikërisht për të ndarë burime.",
  src: ["P7"]
},
{
  id: "a11", t: "app", type: "multi",
  q: "Cilat janë dy karakteristika të rrjetave peer-to-peer? (Zgjidh dy)",
  o: [
    "Përshkallëzimi",
    "Një drejtim i rrjedhës (transferim vetëm në një drejtim)",
    "Burime të decentralizuara",
    "Ndarje (dhe përdorim) i burimeve pa një server të dedikuar",
    "Llogari ose burime të centralizuara"
  ],
  a: [2, 3],
  eli5: "Në një rrjet P2P nuk ka «shef». Si ndahen burimet?",
  why: "Rrjetet P2P kanë burime të shpërndara nëpër pajisje dhe ndajnë burime pa server të dedikuar. Nuk përshkallëzohen mirë, trafiku shkon në të dy drejtimet, dhe nuk kanë llogari qendrore.",
  src: ["P6", "P7", "P12"]
},
{
  id: "a12", t: "app",
  q: "Cila nga të mëposhtmet është karakteristikë e rrjetave peer-to-peer?",
  en: "Which of the following is characteristic of peer-to-peer networks?",
  o: ["Të përshkallëzueshme", "Rrjedhë e të dhënave në një drejtim", "Llogari të centralizuara përdoruesish", "Ndarje burimesh pa një server të dedikuar"],
  a: 3,
  eli5: "Kompjuterat ndajnë file direkt me njëri-tjetrin, pa server. Cili opsion e thotë këtë?",
  why: "P2P = ndarje burimesh pa server të dedikuar. Nuk përshkallëzohet mirë (bëhet kaotik kur rritet), trafiku është në dy drejtime dhe llogaritë nuk janë qendrore.",
  src: ["P10"]
},
{
  id: "a13", t: "app", type: "multi",
  q: "Cilat janë dy karakteristika të client-ëve në rrjetat e të dhënave? (Zgjidh dy)",
  o: ["Përdorin daemon-ët", "Janë rezervuarë të dhënash", "Presin kërkesa nga serverat", "Iniciojnë shkëmbimin e të dhënave", "Mund të ngarkojnë të dhëna në server"],
  a: [3, 4],
  eli5: "Browser-i yt është client. Çfarë bën ai: pret apo kërkon?",
  why: "Client-i fillon komunikimin dhe mund të ngarkojë (upload) të dhëna në server. Daemon-ët, ruajtja e të dhënave dhe pritja e kërkesave janë tipare të serverit.",
  src: ["P6", "P7"]
},
{
  id: "a14", t: "app",
  q: "Cila nga të mëposhtmet është karakteristikë e client-ëve në rrjetat e të dhënave?",
  en: "Which of the following is characteristic of clients in data networks?",
  o: ["Përdorin daemon-ë", "Janë depo (repository) të dhënash", "Mund të ngarkojnë të dhëna në servera", "Dëgjojnë për kërkesa nga serverat"],
  a: 2,
  eli5: "Cili opsion përshkruan diçka që bën browser-i yt (jo serveri)?",
  why: "Client-i mund të ngarkojë të dhëna në server. Daemon-ët (procese në sfond që dëgjojnë), depot e të dhënave dhe pritja e kërkesave janë tipare të serverit.",
  src: ["P10"]
},
{
  id: "a15", t: "app", type: "multi",
  q: "Një administrator rrjeti po dizenjon një rrjet për një degë të re të zyrës me 25 kompjutera. Cilat janë avantazhet e përdorimit të modelit client-server? (Zgjidh dy)",
  o: [
    "Administrim i centralizuar",
    "Është e lehtë të vendoset (dhe menaxhohet) siguria",
    "Nuk kërkon software të specializuar",
    "Kosto e ulët implementimi",
    "Rrjet i decentralizuar"
  ],
  a: [0, 1],
  eli5: "Pse një zyrë me 25 vetë do të donte një «server shef» në mes?",
  why: "Me server qendror gjithçka menaxhohet nga një vend dhe siguria kontrollohet më lehtë. Por kërkon software të specializuar (OS serveri) dhe kushton më shumë, dhe është i centralizuar, jo i decentralizuar.",
  src: ["P6", "P7", "P11"]
},
{
  id: "a16", t: "app",
  q: "Një administrator rrjeti po dizenjon një rrjet për një degë të re me 25 përdorues. Cilat janë avantazhet e përdorimit të modelit client-server?",
  en: "A network administrator is designing a network for a new branch office of twenty-five users. What are the advantages of using a client-server model?",
  o: ["Administrim i centralizuar", "Nuk kërkon software të specializuar", "Kosto më e ulët implementimi", "Të gjitha më sipër"],
  a: 0, fixed: true,
  eli5: "Vetëm një avantazh është i vërtetë këtu. Cili?",
  why: "Avantazhi kryesor është administrimi i centralizuar. Client-server kërkon software të specializuar dhe kushton më shumë se P2P, ndaj «të gjitha më sipër» është gabim.",
  src: ["P10"]
},
{
  id: "a17", t: "app", type: "multi",
  q: "Cilat janë dy format e software-ve të shtresës Application? (Zgjidh dy)",
  o: ["Aplikacionet", "Shërbimet", "Dialogjet", "Kërkesat", "Proceset"],
  a: [0, 1],
  note: "Në Quiz 2-B ishte me një opsion të vetëm: «Applikacionet dhe Shërbimet».",
  eli5: "Software-i i katit të sipërm vjen në dy forma: ato që i hap ti dhe ato që punojnë në sfond. Si quhen?",
  why: "Aplikacionet (p.sh. browser-i) dhe shërbimet (p.sh. DNS, DHCP që punojnë në sfond) janë dy format e software-it në shtresën Application. Dialogjet, kërkesat dhe proceset nuk janë «forma software-i» në këtë kuptim.",
  src: ["P6", "P7"]
},
{
  id: "a18", t: "app",
  q: "Cila nga të mëposhtmet është një formë e software-it të shtresës Application?",
  en: "Which of the following is a form of Application Layer software?",
  o: ["Aplikacionet", "Dialogjet", "Kërkesat", "Porta e aplikacioneve"],
  a: 0,
  eli5: "Cila nga këto është një lloj programi i katit të sipërm?",
  why: "Aplikacionet (dhe shërbimet) janë format e software-it Application. Dialogjet, kërkesat dhe portat nuk janë software.",
  src: ["P10"]
},
{
  id: "a19", t: "app", type: "multi",
  q: "Cilët protokolle përdoren për të kontrolluar transferimin e burimeve web nga një web server te një client browser? (Zgjidh dy)",
  o: ["ASP", "FTP", "HTML", "HTTP", "HTTPS", "IP"],
  a: [3, 4],
  eli5: "Me cilat dy protokolle «flet» browser-i me faqen web?",
  why: "HTTP dhe HTTPS (versioni i enkriptuar) transferojnë faqet web. HTML dhe ASP janë gjuhë/teknologji për faqe, jo protokolle transferimi. FTP është për file, IP është shtresa Network.",
  src: ["P6", "P7", "P11"]
},
{
  id: "a20", t: "app",
  q: "Cilët dy protokolle përdoren për të kontrolluar transferimin e burimeve web nga një web server te një client browser?",
  en: "Which two protocols are used to control the transfer of web resources from a web server to a client browser?",
  o: ["ASP, FTP", "FTP, HTTP", "HTML, IP", "HTTP, HTTPS"],
  a: 3,
  eli5: "Cili çift ka vetëm protokollet e web-it?",
  why: "HTTP dhe HTTPS janë protokollet e web-it. Çdo çift tjetër përmban diçka që s'është protokoll web (ASP, HTML) ose shërben për tjetër gjë (FTP, IP).",
  src: ["P10"]
},
{
  id: "a21", t: "app",
  q: "Duke ju referuar figurës, cili term i përket transferimit të të dhënave në drejtimin e treguar nga shigjeta?",
  en: "Refer to the exhibit. Which term applies to a data transfer in the direction indicated by the arrow?",
  img: "img/upload.jpg",
  cap: "Shigjeta shkon nga CLIENT (djathtas) te SERVER (majtas).",
  o: ["Download", "Data read", "Data write", "Upload"],
  a: 3,
  eli5: "Të dhënat shkojnë nga kompjuteri yt drejt serverit. Si quhet kjo?",
  why: "Nga client-i te serveri = upload. Nga serveri te client-i = download. «Data read/write» nuk janë termat e përdorur për këtë.",
  src: ["P5", "P10"]
},
{
  id: "a22", t: "app",
  q: "Kalimi apo zhvendosja e të dhënave nga serveri te klienti quhet?",
  o: ["Download", "Data read", "Data write", "Upload"],
  a: 0,
  eli5: "Kur shkarkon një film nga interneti në kompjuterin tënd, si quhet?",
  why: "Server → client = download. Client → server = upload.",
  src: ["P8", "P13"]
},
{
  id: "a23", t: "app",
  q: "Kalimi apo zhvendosja e të dhënave nga klienti te serveri quhet?",
  o: ["Data write", "Download", "Upload", "Data read"],
  a: 2,
  eli5: "Kur ngarkon një foto nga telefoni në Instagram, si quhet?",
  why: "Client → server = upload. Server → client = download.",
  src: ["P9"]
},
{
  id: "a24", t: "app",
  q: "Cili protokoll përdoret për të transferuar faqet web nga serveri te klienti?",
  o: ["HTML", "HTTP", "POP", "SMTP"],
  a: 1,
  eli5: "Cili protokoll fillon me «http://» në browser?",
  why: "HTTP transferon faqet web. HTML është gjuha me të cilën shkruhen faqet, POP dhe SMTP janë për email.",
  src: ["P8", "P9", "P13"]
},
{
  id: "a25", t: "app",
  q: "Çfarë është GET?",
  o: [
    "Një përgjigje nga serveri",
    "Një mesazh që ngarkon burimet në web server",
    "Një kërkesë e klientit për të marrë të dhëna nga serveri",
    "Një mesazh që ngarkon burimet në webserver dhe përditëson në kohë reale webfaqen"
  ],
  a: 2,
  eli5: "GET = «më jep». Kush i thotë kujt?",
  why: "GET është kërkesë HTTP e klientit për të marrë një burim (faqe, foto) nga serveri. Ngarkimi i të dhënave në server bëhet me POST (ose PUT).",
  src: ["P8"]
},
{
  id: "a26", t: "app",
  q: "Çfarë është POST?",
  o: [
    "Një mesazh që ngarkon burimet në web server",
    "Një përgjigje nga serveri",
    "Një mesazh që ngarkon burimet te klienti",
    "Një kërkesë e klientit për të marrë të dhëna nga serveri"
  ],
  a: 0,
  eli5: "POST = «merre këtë». Ku shkojnë të dhënat?",
  why: "POST dërgon/ngarkon të dhëna nga klienti në web server (p.sh. kur plotëson një formular). Marrja e të dhënave bëhet me GET.",
  src: ["P9"]
},
{
  id: "a27", t: "app",
  q: "Enkriptimi i të dhënave është proces që kryhet për të garantuar sigurinë e të dhënave dhe informacionit. Shtresa që e kryen këtë proces është:",
  o: ["Session", "Security", "Application", "Presentation"],
  a: 3,
  eli5: "Cili kat i OSI merret me «formën» e të dhënave: kodim, kompresim, enkriptim?",
  why: "Presentation (shtresa 6) bën kodimin, kompresimin dhe enkriptimin. «Security» nuk është shtresë e OSI.",
  src: ["P8", "P9"]
},
{
  id: "a28", t: "app",
  q: "Kur administratori i një webfaqeje ndryshon adresat IP të nameserver-ave ku mbahet faqja, atëherë:",
  o: ["Webfaqja ndalon së funksionuari", "Rekordet e email-it duhet të krijohen përsëri", "Webfaqja duhet rikrijuar", "Webfaqja funksionon normalisht"],
  a: 3,
  eli5: "Ndryshon «libri i telefonave» (DNS) që tregon ku ndodhet faqja, por vetë faqja nuk preket. A punon ajo?",
  why: "Nameserver-at vetëm i tregojnë botës ku ndodhet faqja. Kur administratori i përditëson saktë, faqja vazhdon të punojë normalisht (pas përhapjes së DNS). Nuk ka nevojë të rikrijohet faqja apo email-i.",
  src: ["P8", "P9"]
},
{
  id: "a29", t: "app",
  q: "Duke ju referuar URL-së https://www.paypal.com/al/home, cili është domain-i i nivelit të lartë (top-level domain)?",
  o: ["paypal.com", ".com", "www.paypal.com", "https"],
  a: 1,
  eli5: "Pjesa e fundit e emrit (pas pikës së fundit) është «niveli më i lartë». Cila është?",
  why: "TLD është pjesa e fundit: .com. paypal.com është emri i domain-it (niveli i dytë + TLD), www është host-i, https është protokolli.",
  src: ["P8", "P13"]
},
{
  id: "a30", t: "app",
  q: "Duke ju referuar URL-së https://www.paypal.com/al/home, cili është emri i domain-it?",
  o: ["https", "www.paypal.com", "paypal.com", ".com", "www"],
  a: 2,
  eli5: "Emri që blen një kompani (pa «www» dhe pa protokoll). Cili është?",
  why: "Emri i domain-it është paypal.com. www.paypal.com është emri i host-it (FQDN), .com është TLD, https është protokolli, www është emri i host-it.",
  src: ["P9"]
},
{
  id: "a31", t: "app",
  q: "Duke ju referuar figurës (URL: http://www.cisco.com/web/learning/netacad/index.html), cili është domain-i i nivelit të lartë?",
  en: "Refer to the exhibit. Which is the top-level domain of the URL shown there?",
  o: ["cisco.com", ".com", "www", "http://"],
  a: 1,
  eli5: "Cila është pjesa e fundit e emrit të faqes?",
  why: "Top-level domain është .com. cisco.com është domain-i, www është host-i, http:// është protokolli.",
  src: ["P10"]
},
{
  id: "a32", t: "app", fixed: true,
  q: "Cila është radha e mesazheve të shkëmbyera ndërmjet serverit DHCP dhe një klienti DHCP, ku klienti në mënyrë të suksesshme është lidhur në rrjet?",
  o: [
    "DHCP DISCOVER, DHCP ACK, DHCP REQUEST, DHCP OFFER",
    "DHCP DISCOVER, DHCP OFFER, DHCP REQUEST, DHCP ACK",
    "DHCP DISCOVER, DHCP OFFER, DHCP REQUEST, DHCP NACK",
    "DHCP DISCOVER, DHCP OFFER, DHCP ACK, DHCP REQUEST"
  ],
  a: 1,
  eli5: "Telefoni i ri kërkon një adresë: «Ka njeri?» → «Merre këtë» → «E dua» → «OK, e jotja». Cila është radha?",
  why: "DORA: Discover (klienti kërkon server), Offer (serveri ofron IP), Request (klienti e kërkon zyrtarisht), Ack (serveri konfirmon). NACK do të thoshte refuzim, pra jo lidhje e suksesshme.",
  src: ["P8", "P9"]
},
{
  id: "a33", t: "app",
  q: "Protokolli DHCP kryen alokimin e adresave IP hosteve në një rrjet në mënyrë:",
  o: ["Dinamike dhe për një kohë të pakufizuar", "Statike dhe për një kohë të kufizuar", "Dinamike dhe për një kohë të kufizuar", "Statike dhe për një kohë të pakufizuar"],
  a: 2,
  eli5: "DHCP ta «jep me qira» adresën. Automatikisht apo me dorë? Përgjithmonë apo për pak kohë?",
  why: "DHCP i jep adresat automatikisht (dinamike) dhe me afat (lease). Kur afati mbaron, klienti duhet ta rinovojë ose adresa i jepet dikujt tjetër.",
  src: ["P8"]
},
{
  id: "a34", t: "app",
  q: "Në rast se një host klient (web browser) kërkon nga serveri DNS lokal të kryejë address resolution të një faqeje web, atëherë serveri DNS do të shohë rekordet fillimisht në:",
  o: ["Root Servers", "gTLD DNS Servers", "ccTLD DNS Servers", "Cache-in e serverit të tij"],
  a: 3,
  eli5: "Para se të pyesë dikë tjetër, ku shikon serveri DNS së pari?",
  why: "Serveri DNS kontrollon fillimisht cache-in e vet (përgjigjet e ruajtura më parë). Vetëm nëse s'e gjen aty, pyet root serverat, pastaj TLD serverat (gTLD si .com ose ccTLD si .al).",
  src: ["P8", "P9"]
},
{
  id: "a35", t: "app",
  q: "Sa lidhje kërkon protokolli FTP të vendosen midis klientit dhe serverit në mënyrë që të dhënat të transferohen në mënyrë të suksesshme?",
  o: ["1", "2", "3", "4"],
  a: 1, fixed: true,
  eli5: "FTP ka një linjë për «bisedë» dhe një tjetër për «kamionin me file». Sa janë?",
  why: "FTP përdor 2 lidhje: kontrolli (porta 21, për komandat) dhe të dhënat (porta 20, për file-t).",
  src: ["P9"]
},
{
  id: "a36", t: "app",
  q: "Cili nga pohimet e mëposhtme është korrekt në lidhje me rolin e MTA?",
  en: "Which of the following is correct concerning the role of MTA?",
  o: [
    "Merr email-in nga MUA e klientit",
    "Merr email-in nëpërmjet protokollit POP3",
    "Dorëzon email-in te klientët nëpërmjet protokollit POP3",
    "Drejton email-in te MDA në serverat e tjerë"
  ],
  a: 0,
  eli5: "MTA është «postieri» midis serverave. Nga kush e merr ai letrën fillimisht?",
  why: "MTA (Mail Transfer Agent) merr email-in nga MUA-ja e klientit (ose nga një MTA tjetër) dhe e çon te MTA e serverit të duhur me SMTP. POP3 përdoret nga klienti për të shkarkuar email-in, jo nga MTA. Te serverat e tjerë MTA e dërgon te MTA, jo te MDA (MDA është vetëm në serverin lokal).",
  src: ["P10"]
},
{
  id: "a37", t: "app", type: "match",
  q: "Bashkoni funksionet me komponentin e duhur të email-it.",
  items: [
    { t: "Zgjidh çështjet e mbërritjes finale (delivery) të e-maileve", a: "MDA" },
    { t: "Forward mailet midis serverave duke përdorur SMTP", a: "MTA" },
    { t: "Merr e-mailet duke përdorur protokollin POP", a: "MUA" },
    { t: "Kryen dërgimin e e-maileve në mailbox-in e përdoruesit", a: "MDA" },
    { t: "Përdoret nga klienti për të aksesuar dhe lexuar mail-et", a: "MUA" },
    { t: "Merr e-mailet nga klienti dhe nis procesin e transferimit", a: "MTA" }
  ],
  choices: ["MTA", "MDA", "MUA"],
  eli5: "MUA = programi yt i email-it. MTA = postieri mes serverave. MDA = ai që e fut letrën në kutinë postare.",
  why: "MUA (Mail User Agent, p.sh. Outlook) lexon email-et dhe i shkarkon me POP. MTA (Mail Transfer Agent) merr email-in nga klienti dhe e çon midis serverave me SMTP. MDA (Mail Delivery Agent) bën dorëzimin final në mailbox.",
  src: ["P11"]
},
{
  id: "a38", t: "app", type: "multi",
  q: "Cilët komponentë e-mail përdoren për të transferuar e-mailet midis serverave? (Zgjidh dy)",
  o: ["MDA", "SMTP", "MTA", "MUA", "POP3"],
  a: [1, 2],
  note: "Në foto shiheshin vetëm opsionet a) MDA dhe b) SMTP; të tjerat janë rindërtuar.",
  eli5: "Kush e çon letrën nga një zyrë postare te tjetra, dhe me cilin protokoll?",
  why: "Midis serverave email-i lëviz nga MTA te MTA duke përdorur protokollin SMTP. MDA e dorëzon lokalisht në mailbox, MUA dhe POP3 janë nga ana e përdoruesit.",
  src: ["P12"]
},
{
  id: "a39", t: "app",
  q: "Një përdorues shkruan www.example.com në browser. Cila është radha e saktë e ngjarjeve?",
  o: [
    "Kërkesë DHCP → kërkesë HTTP GET → lidhje TCP → kërkesë DNS",
    "Kërkesë DNS për adresën IP → lidhje TCP me serverin → kërkesë HTTP GET → përgjigje HTTP me faqen",
    "Lidhje TCP → kërkesë DNS → përgjigje HTTP me faqen → kërkesë HTTP GET"
  ],
  a: 1, fixed: true,
  eli5: "Para se t'i trokasësh derës, duhet të dish adresën (DNS), pastaj troket (TCP), pastaj kërkon (GET) dhe merr (përgjigja).",
  why: "1) DNS e kthen emrin në adresë IP. 2) Browser-i hap lidhjen TCP me serverin (three-way handshake). 3) Dërgon HTTP GET. 4) Serveri kthen përgjigjen HTTP me faqen. Pa IP nuk mund të hapet TCP, dhe përgjigja s'mund të vijë para GET-it.",
  note: "Në foto opsioni i katërt (d) është i prerë; janë dhënë vetëm tre të parët.",
  src: ["P13"]
},
{
  id: "a40", t: "app",
  q: "Cili protokoll përdoret nga klienti i postës për të dërguar një mesazh email te serveri i postës?",
  o: ["SMTP", "IMAP", "POP3", "HTTP"],
  a: 0,
  eli5: "Për të «postuar» letrën përdor SMTP. Për ta «tërhequr» nga kutia përdor POP3 ose IMAP.",
  why: "SMTP (Simple Mail Transfer Protocol, porta 25) dërgon email-in nga klienti te serveri dhe midis serverave. POP3 dhe IMAP përdoren për të marrë email-in nga serveri. HTTP është për faqet web.",
  src: ["P13"]
}
);
