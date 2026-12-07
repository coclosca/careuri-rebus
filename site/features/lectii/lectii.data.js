/* PlayLudiq · Lecții animate · Fizică, clasa a VI-a.
   Order and topics follow the textbook (Art Klett, digital edition on manuale.edu.ro).
   Explanations, examples, simulations and questions are our own. HTML here is trusted
   markup (b, i, sub, sup, br, p) and is rendered as written. */
const LESSONS = {
  title: "Fizică pe înțelesul tuturor",
  short: "Fizică · clasa a VI-a",
  subtitle: "Lecții animate · clasa a VI-a",
  intro: "Fiecare lecție are o explicație simplă, exemple din viața de zi cu zi, o <b>animație cu care te joci</b> și câteva întrebări la final. Lecțiile urmează ordinea din manual.",
  source: "Lecțiile urmează ordinea și temele din manualul de Fizică pentru clasa a VI-a (Art Klett), ediția digitală de pe manuale.edu.ro. Explicațiile, animațiile și întrebările sunt făcute de PlayLudiq și nu înlocuiesc manualul sau profesorul.",
  units: [
    { n: 1, title: "Concepte de bază în fizică", about: "Ce studiază fizica, ce măsurăm și cum măsurăm corect.", lessons: ["u1-l1", "u1-l2", "u1-l3", "u1-l4", "u1-l5", "u1-l6", "u1-l7", "u1-l8", "u1-l9", "u1-l10"] },
    { n: 2, title: "Fenomene mecanice", about: "Mișcare, viteză, masă, densitate și forțe.", lessons: ["u2-l1", "u2-l2", "u2-l3", "u2-l4", "u2-l5", "u2-l6", "u2-l7", "u2-l8", "u2-l9", "u2-l10", "u2-l11", "u2-l12", "u2-l13", "u2-l14"] },
    { n: 3, title: "Fenomene termice", about: "Cald și rece, temperatura, dilatarea și stările de agregare.", lessons: ["u3-l1", "u3-l2", "u3-l3", "u3-l4", "u3-l5"] },
    { n: 4, title: "Fenomene electrice și magnetice", about: "Magneți, busola, electrizarea și circuitele electrice.", lessons: ["u4-l1", "u4-l2", "u4-l3", "u4-l4", "u4-l5", "u4-l6", "u4-l7", "u4-l8", "u4-l9"] },
    { n: 5, title: "Fenomene optice", about: "Lumina, umbra, eclipsele, oglinzile și refracția.", lessons: ["u5-l1", "u5-l2", "u5-l3", "u5-l4"] }
  ],
  lessons: [
    {
      id: "u1-l1", unit: 1, n: 1, pages: "10–13", title: "Introducere în studiul fizicii",
      intro: "Fizica e știința care încearcă să răspundă la întrebări de tipul <b>„de ce?”</b> și <b>„cum?”</b> despre tot ce se întâmplă în jurul nostru.",
      blocks: [
        { t: "text", h: "Ce face un fizician?", html: "<p>Se uită atent la lume (<b>observă</b>), își pune întrebări, face <b>experimente</b> ca să verifice ce crede și apoi trage o concluzie. Telefonul, frigiderul, mașina și laserul de la dentist au pornit toate din laboratoarele fizicienilor.</p>", key: "Știința înseamnă să înțelegi lumea prin <b>observație</b> și <b>experiment</b>." },
        { t: "sim", sim: "metoda", h: "Pașii unui mic cercetător", html: "<p>Apasă pe buton și urmărește cum ar lucra un fizician cu o întrebare simplă: cad corpurile grele mai repede decât cele ușoare?</p>" },
        { t: "text", h: "Câțiva fizicieni celebri", html: "<p><b>Thales din Milet</b> a observat, acum peste 2.500 de ani, că chihlimbarul frecat atrage bucățele ușoare. <b>Arhimede</b> a explicat de ce plutesc corpurile. <b>Aristotel</b> a folosit primul cuvântul „fizică”. <b>Galileo Galilei</b> a pus experimentul la baza științei, iar <b>Isaac Newton</b> a creat mecanica clasică.</p>" },
        { t: "facts", items: [["4,2 ani‑lumină", "până la Alpha Centauri, cel mai apropiat sistem de stele, unde s‑a găsit o planetă asemănătoare Pământului"], ["„physis”", "în greaca veche înseamnă „natură”: de aici vine cuvântul fizică"]] }
      ],
      quiz: [
        { q: "Ce studiază fizica?", o: ["fenomenele și procesele din natură", "doar plantele și animalele", "doar istoria oamenilor"], c: 0, e: "Fizica explică fenomenele naturii: mișcarea, căldura, lumina, electricitatea." },
        { q: "Prin ce verifică un fizician dacă o idee e adevărată?", o: ["prin experiment", "prin ghicit", "prin vot"], c: 0, e: "Ideea (ipoteza) se verifică prin experiment." },
        { q: "Cine este considerat „părintele” științei moderne, bazată pe experiment?", o: ["Galileo Galilei", "Thales din Milet", "Aristotel"], c: 0, e: "Galilei a pus experimentul și instrumentele în centrul cercetării." },
        { q: "Ce a observat Thales la chihlimbarul frecat cu o stofă?", o: ["atrage corpuri mici și ușoare", "se topește", "devine mai greu"], c: 0, e: "Este fenomenul de electrizare, pe care îl vei studia în Unitatea 4." },
        { q: "Ce înseamnă cuvântul grecesc „atomos”?", o: ["care nu se poate tăia (indivizibil)", "foarte greu", "strălucitor"], c: 0, e: "Grecii credeau că materia e făcută din bucățele care nu se mai pot împărți." }
      ]
    },
    {
      id: "u1-l2", unit: 1, n: 2, pages: "14–17", title: "Corpuri fizice. Starea fizică. Fenomene fizice",
      intro: "Tot ce are formă și ocupă un loc în spațiu este un <b>corp</b>: o carte, o picătură de apă, aerul dintr‑un balon, Luna.",
      blocks: [
        { t: "text", h: "Corp și substanță", html: "<p>Un pahar este un <b>corp</b>, iar sticla din care e făcut este <b>substanța</b>. Din aceeași substanță pot fi făcute corpuri diferite (sticlă: pahar, geam, oglindă), iar același corp poate fi făcut din substanțe diferite (pahar de sticlă sau de plastic).</p>" },
        { t: "sim", sim: "stari", h: "Solid, lichid sau gaz?", html: "<p>Toate corpurile sunt făcute din particule foarte mici. Apasă pe butoane și vezi cum se mișcă particulele în fiecare stare.</p>", key: "<b>Solidul</b> are formă proprie. <b>Lichidul</b> ia forma vasului, dar are volum propriu. <b>Gazul</b> ocupă tot vasul." },
        { t: "text", h: "Fenomen fizic", html: "<p>Când un corp își schimbă starea, spunem că are loc un <b>fenomen fizic</b>: mingea începe să se rostogolească, gheața se topește, becul se aprinde. Fenomenele pot fi <b>mecanice</b> (mișcare), <b>termice</b> (cald, rece), <b>electrice</b>, <b>magnetice</b> și <b>optice</b> (lumină).</p>" },
        { t: "sim", sim: "fenomene", h: "Joc: ce fel de fenomen este?", html: "<p>Citește fenomenul și alege categoria potrivită.</p>" }
      ],
      quiz: [
        { q: "Care dintre următoarele este un <b>corp</b>?", o: ["o minge", "fierul", "apa în general"], c: 0, e: "Mingea are formă și ocupă un loc; fierul și apa sunt substanțe." },
        { q: "Ce stare de agregare ia forma vasului, dar își păstrează volumul?", o: ["lichidă", "solidă", "gazoasă"], c: 0, e: "Un litru de apă rămâne un litru, oricare ar fi forma sticlei." },
        { q: "Topirea gheții este un fenomen:", o: ["termic", "optic", "magnetic"], c: 0, e: "Ține de încălzire și de schimbarea stării de agregare." },
        { q: "Formarea curcubeului este un fenomen:", o: ["optic", "mecanic", "electric"], c: 0, e: "Lumina Soarelui se descompune în picăturile de apă." },
        { q: "În care stare particulele sunt cel mai departe unele de altele?", o: ["gazoasă", "solidă", "lichidă"], c: 0, e: "Particulele gazului zboară liber și ocupă tot spațiul." }
      ]
    },
    {
      id: "u1-l3", unit: 1, n: 3, pages: "18–21", title: "Mărimi fizice, unități de măsură",
      intro: "Cât de lungă e banca? Cât cântărește ghiozdanul? Ca să răspundem cu un număr, avem nevoie de <b>mărimi fizice</b> și de <b>unități de măsură</b>.",
      blocks: [
        { t: "text", h: "A măsura înseamnă a compara", html: "<p><b>Mărimea fizică</b> este o proprietate care se poate măsura: lungimea, masa, timpul, temperatura. A o măsura înseamnă a o compara cu o <b>unitate de măsură</b>. Banca are 1,2 metri înseamnă că încape de 1,2 ori metrul în lungimea ei.</p>", key: "Rezultatul unei măsurări are mereu două părți: <b>un număr și o unitate de măsură</b>. „Masa e 5” nu înseamnă nimic. „Masa e 5 kg” spune tot." },
        { t: "text", h: "Sistemul Internațional (SI)", html: "<p>Ca toată lumea să măsoare la fel, s‑a stabilit <b>Sistemul Internațional de unități (SI)</b>, cu 7 unități fundamentale. Cele mai folosite în clasa a VI‑a: <b>metrul (m)</b> pentru lungime, <b>kilogramul (kg)</b> pentru masă, <b>secunda (s)</b> pentru timp. Celelalte sunt amperul (A), kelvinul (K), molul (mol) și candela (cd).</p>" },
        { t: "sim", sim: "prefixe", h: "Scara cu prefixe", html: "<p>Scrie o valoare și alege unitatea. Vezi aceeași lungime în toate unitățile. <b>kilo</b> = 1000, <b>centi</b> = o sutime, <b>mili</b> = o miime.</p>", after: "<p class=\"lx-note\">Truc: 1 km = 1000 m; 1 m = 100 cm; 1 cm = 10 mm.</p>" }
      ],
      quiz: [
        { q: "Unitatea de măsură pentru lungime în SI este:", o: ["metrul", "kilogramul", "secunda"], c: 0, e: "Kilogramul e pentru masă, secunda pentru timp." },
        { q: "Câte unități fundamentale are Sistemul Internațional?", o: ["7", "3", "10"], c: 0, e: "Metru, kilogram, secundă, amper, kelvin, mol, candelă." },
        { q: "Cât înseamnă 3 km în metri?", o: ["3000 m", "300 m", "30 m"], c: 0, e: "Kilo înseamnă 1000: 3 · 1000 = 3000 m." },
        { q: "Prefixul „mili” înseamnă:", o: ["o miime", "o mie", "o sută"], c: 0, e: "1 mm este a mia parte dintr‑un metru." },
        { q: "Care rezultat al unei măsurări este scris corect?", o: ["1,5 m", "1,5", "metri"], c: 0, e: "Trebuie să fie și numărul, și unitatea de măsură." }
      ]
    },
    {
      id: "u1-l4", unit: 1, n: 4, pages: "22–25", title: "Măsurarea directă a lungimii",
      intro: "Lungimea ne spune cât de lung, de lat sau de înalt e un obiect, sau cât de departe e ceva.",
      blocks: [
        { t: "text", h: "Instrumente pentru lungime", html: "<p><b>Rigla</b> pentru caiet, <b>metrul de tâmplărie</b> și <b>ruleta</b> pentru camere și terenuri, <b>șublerul</b> pentru lucruri mici, de exemplu grosimea unui creion. Fiecare are o <b>cea mai mică diviziune</b>: la riglă este de 1 mm.</p>", key: "Așezi rigla de‑a lungul obiectului, cu <b>0 la un capăt</b>, și citești la celălalt capăt, privind drept, de sus." },
        { t: "sim", sim: "rigla", h: "Măsoară creionul", html: "<p>Citește lungimea creionului pe riglă și scrie‑o în centimetri, cu virgulă (de exemplu 7,4). Ai grijă: uneori creionul nu începe de la 0!</p>" },
        { t: "facts", items: [["5 mm", "lungimea unei furnici roșii"], ["8 850 m", "înălțimea Everestului, cel mai înalt munte"], ["12 756 km", "diametrul Pământului la Ecuator"], ["1 cot egiptean", "era distanța de la cot până la vârful degetului mijlociu"]] }
      ],
      quiz: [
        { q: "Cu ce instrument măsori cel mai bine grosimea unui creion?", o: ["șublerul", "ruleta", "metrul de tâmplărie"], c: 0, e: "Șublerul măsoară precis lucruri mici." },
        { q: "Cea mai mică diviziune a unei rigle obișnuite este:", o: ["1 mm", "1 cm", "1 m"], c: 0, e: "Liniuțele mici dintre centimetri sunt milimetri." },
        { q: "Un creion începe la 2 cm pe riglă și se termină la 9,5 cm. Cât e de lung?", o: ["7,5 cm", "9,5 cm", "11,5 cm"], c: 0, e: "Scazi: 9,5 − 2 = 7,5 cm." },
        { q: "Cum trebuie să privești gradațiile riglei?", o: ["drept, perpendicular pe riglă", "din lateral", "de foarte departe"], c: 0, e: "Altfel faci o eroare de citire." },
        { q: "Cu ce măsori lungimea clasei?", o: ["cu ruleta", "cu șublerul", "cu rigla de 15 cm"], c: 0, e: "Pentru lungimi mari folosești ruleta." }
      ]
    },
    {
      id: "u1-l5", unit: 1, n: 5, pages: "26–27", title: "Măsurarea directă a ariei",
      intro: "<b>Aria</b> ne spune cât loc ocupă o suprafață: o foaie, podeaua camerei, un teren de fotbal.",
      blocks: [
        { t: "text", h: "Numărăm pătrățele", html: "<p>Unitatea de arie este <b>metrul pătrat (m²)</b>: un pătrat cu latura de 1 m. Pentru suprafețe mici folosim <b>cm²</b>, iar pentru țări întregi <b>km²</b>. A măsura o arie înseamnă a număra câte pătrate‑unitate încap în ea.</p>", key: "La dreptunghi nu e nevoie să numeri pătratele unul câte unul: <b>A = L · l</b> (lungimea ori lățimea)." },
        { t: "sim", sim: "arie", h: "Umple dreptunghiul", html: "<p>Mută cursoarele. Fiecare pătrățel are 1 cm². Numără rândurile și coloanele: vei vedea de unde vine formula.</p>" },
        { t: "facts", items: [["238 397 km²", "aria României"], ["4 500–8 250 m²", "aria unui teren de fotbal"], ["1 045 mm²", "o bancnotă românească de 10 bani din 1917, una dintre cele mai mici din lume"], ["1 m² = 10 000 cm²", "pentru că 100 cm · 100 cm = 10 000 cm²"]] }
      ],
      quiz: [
        { q: "Unitatea de măsură pentru arie în SI este:", o: ["metrul pătrat (m²)", "metrul (m)", "metrul cub (m³)"], c: 0, e: "Aria se măsoară în pătrate: m²." },
        { q: "Un dreptunghi are 6 cm și 4 cm. Ce arie are?", o: ["24 cm²", "10 cm²", "20 cm²"], c: 0, e: "A = 6 cm · 4 cm = 24 cm²." },
        { q: "Un pătrat are latura de 5 m. Ce arie are?", o: ["25 m²", "20 m²", "10 m²"], c: 0, e: "A = 5 m · 5 m = 25 m²." },
        { q: "Câți cm² are 1 m²?", o: ["10 000", "100", "1000"], c: 0, e: "100 cm · 100 cm = 10 000 cm²." },
        { q: "În ce unitate exprimi aria unei țări?", o: ["km²", "cm²", "mm²"], c: 0, e: "Pentru suprafețe foarte mari folosim km²." }
      ]
    },
    {
      id: "u1-l6", unit: 1, n: 6, pages: "28–29", title: "Măsurarea directă a volumului",
      intro: "<b>Volumul</b> ne spune cât spațiu ocupă un corp: cât încape într‑o sticlă sau cât loc ocupă o piatră.",
      blocks: [
        { t: "text", h: "Litri și centimetri cubi", html: "<p>Unitatea din SI este <b>metrul cub (m³)</b>. În viața de zi cu zi folosim <b>litrul (L)</b> și <b>mililitrul (mL)</b>. Ține minte: <b>1 L = 1 dm³</b> și <b>1 mL = 1 cm³</b>. Volumul lichidelor se măsoară cu <b>cilindrul gradat</b>, cu pahare sau căni gradate.</p>", key: "Volumul unei pietre (corp cu formă neregulată): o scufunzi în cilindrul cu apă. <b>V piatră = V final − V inițial</b>." },
        { t: "sim", sim: "volum", h: "Află volumul pietrei", html: "<p>Citește nivelul apei, scufundă piatra, citește din nou, apoi scrie volumul pietrei.</p>", after: "<p class=\"lx-note\">La apă, citești nivelul la partea de jos a suprafeței curbate, cu ochii la aceeași înălțime.</p>" },
        { t: "facts", items: [["5 L", "cam atât sânge are un om adult"], ["5 mm³", "volumul unui bob de grâu"], ["547 000 km³", "apa din Marea Neagră"], ["1 m³ = 1000 L", "un cub cu latura de 1 m ar umple 1000 de sticle de 1 L"]] }
      ],
      quiz: [
        { q: "1 mL este egal cu:", o: ["1 cm³", "1 m³", "1 dm³"], c: 0, e: "Un mililitru încape exact într‑un cub cu latura de 1 cm." },
        { q: "Câți litri sunt într‑un metru cub?", o: ["1000", "100", "10"], c: 0, e: "1 m³ = 1000 dm³ = 1000 L." },
        { q: "În cilindru erau 50 mL de apă. După ce pui o piatră, nivelul e la 72 mL. Ce volum are piatra?", o: ["22 cm³", "72 cm³", "122 cm³"], c: 0, e: "72 − 50 = 22 mL = 22 cm³." },
        { q: "Cu ce instrument măsori volumul unui lichid?", o: ["cilindrul gradat", "rigla", "cântarul"], c: 0, e: "Cilindrul gradat are gradații în mL." },
        { q: "Care este unitatea de volum în SI?", o: ["metrul cub (m³)", "litrul (L)", "metrul pătrat (m²)"], c: 0, e: "Litrul e foarte folosit, dar unitatea SI este m³." }
      ]
    },
    {
      id: "u1-l7", unit: 1, n: 7, pages: "30–31", title: "Măsurarea directă a timpului",
      intro: "Cât durează o oră de curs? Dar o bătaie a inimii? <b>Timpul</b> măsoară durata întâmplărilor.",
      blocks: [
        { t: "text", h: "Secunda și surorile ei", html: "<p>Unitatea de timp în SI este <b>secunda (s)</b>, cam cât o bătaie a inimii în repaus. <b>1 min = 60 s</b>, <b>1 h = 60 min = 3600 s</b>, o zi are 24 h, un an are 365 de zile (366 în anul bisect). Timpul se măsoară cu <b>ceasul</b>, <b>cronometrul</b> (la sport), <b>metronomul</b> (la muzică) sau, demult, cu <b>clepsidra</b>.</p>", key: "Ca să măsori precis o durată scurtă, măsori <b>de mai multe ori</b> sau măsori <b>mai multe repetări</b> și împarți." },
        { t: "sim", sim: "pendul", h: "Pendulul, primul ceas precis", html: "<p>Pornește pendulul. Cronometrul numără 10 oscilații (o oscilație = dus și întors). Schimbă lungimea firului: ce observi?</p>", after: "<p class=\"lx-note\">Un fir mai lung oscilează mai încet. Așa se reglau ceasurile cu pendul.</p>" },
        { t: "facts", items: [["0,3 s", "durează, în medie, un reflex nervos"], ["peste 170 de ani", "poate trăi o țestoasă uriașă de Galapagos"], ["4,57 miliarde de ani", "vârsta Pământului"], ["1 h", "durează un meci de handbal"]] }
      ],
      quiz: [
        { q: "Unitatea de timp în SI este:", o: ["secunda", "minutul", "ora"], c: 0, e: "Minutul și ora sunt multipli ai secundei." },
        { q: "Câte secunde are o oră?", o: ["3600", "60", "1000"], c: 0, e: "60 min · 60 s = 3600 s." },
        { q: "Ce instrument folosești la o cursă de atletism?", o: ["cronometrul", "metronomul", "clepsidra"], c: 0, e: "Cronometrul măsoară precis durate scurte." },
        { q: "Un pendul face 10 oscilații în 15 secunde. Cât durează o oscilație?", o: ["1,5 s", "15 s", "150 s"], c: 0, e: "15 s : 10 = 1,5 s." },
        { q: "Câte zile are un an bisect?", o: ["366", "365", "360"], c: 0, e: "Februarie are atunci 29 de zile." }
      ]
    },
    {
      id: "u1-l8", unit: 1, n: 8, pages: "32–33", title: "Erori de măsurare, surse de erori",
      intro: "Nicio măsurare nu e perfectă. Important e să știm <b>de unde vin greșelile</b> și cum le facem cât mai mici.",
      blocks: [
        { t: "text", h: "Ce este o eroare?", html: "<p><b>Eroarea</b> este diferența dintre ce am măsurat și valoarea adevărată. Erorile pot fi: <b>grosolane</b> (o greșeală mare: am citit 68 în loc de 62), <b>sistematice</b> (mereu în același sens: rigla nu pornește de la 0) și <b>întâmplătoare</b> (mici, din cauze greu de controlat: mâna tremură, curent de aer).</p>", key: "Eroarea de citire este cel mult <b>cea mai mică diviziune</b> a instrumentului: la o riglă gradată în milimetri, 1 mm." },
        { t: "sim", sim: "paralaxa", h: "De unde te uiți contează", html: "<p>Apasă pe butoane și vezi ce valoare citești când ochiul e prea sus, drept sau prea jos. Nivelul real al apei este 60 mL.</p>" },
        { t: "text", h: "Cum micșorăm erorile", html: "<p>Alegem <b>instrumentul potrivit</b> (rigla pentru lungimea creionului, șublerul pentru grosimea lui), citim <b>perpendicular</b> pe scală, avem <b>lumină bună</b> și repetăm măsurarea de <b>3 până la 10 ori</b>.</p>" }
      ],
      quiz: [
        { q: "Ce fel de eroare faci dacă uiți că rigla nu pornește de la 0 și citești mereu cu 1 cm prea mult?", o: ["sistematică", "întâmplătoare", "nicio eroare"], c: 0, e: "Se repetă la fel, în același sens, la fiecare măsurare." },
        { q: "Cum trebuie să privești scala când citești?", o: ["perpendicular, drept în dreptul gradației", "de sus, în unghi", "de jos, în unghi"], c: 0, e: "Altfel apare eroarea de paralaxă." },
        { q: "Cât este eroarea de citire la o riglă gradată în milimetri?", o: ["1 mm", "1 cm", "0"], c: 0, e: "Cel mult cea mai mică diviziune." },
        { q: "Ce faci cu o valoare care e foarte diferită de celelalte?", o: ["o elimini și repeți măsurarea", "o păstrezi neapărat", "o înmulțești cu 2"], c: 0, e: "Este, cel mai probabil, o eroare grosolană." },
        { q: "De câte ori e bine să repeți o măsurare simplă?", o: ["de 3–10 ori", "o singură dată", "de 1000 de ori"], c: 0, e: "Mai multe măsurări micșorează efectul erorilor întâmplătoare." }
      ]
    },
    {
      id: "u1-l9", unit: 1, n: 9, pages: "34–35", title: "Valoare medie și eroare absolută medie",
      intro: "Dacă măsori aceeași bancă de 5 ori, s‑ar putea să obții 5 numere puțin diferite. Care e cel bun? Le folosim pe toate!",
      blocks: [
        { t: "text", h: "Media aritmetică", html: "<p><b>Valoarea medie</b> x̄ = suma valorilor : numărul de măsurări. Ea e cea mai apropiată de valoarea adevărată. <b>Abaterea</b> fiecărei măsurări este |x − x̄|, adică cât de departe e de medie. <b>Eroarea absolută medie</b> este media acestor abateri.</p>", key: "Rezultatul se scrie: <b>x = x̄ ± Δx̄</b>. De exemplu, 62,48 ± 0,10 cm." },
        { t: "sim", sim: "medie", h: "Calculăm pas cu pas", html: "<p>Ana a măsurat lungimea băncii de 6 ori. Urmează cei 3 pași.</p>" }
      ],
      quiz: [
        { q: "Ce valoare medie au măsurătorile 10 cm, 12 cm și 11 cm?", o: ["11 cm", "33 cm", "12 cm"], c: 0, e: "(10 + 12 + 11) : 3 = 33 : 3 = 11 cm." },
        { q: "Abaterea absolută a unei măsurări de 12 cm, când media este 11 cm, este:", o: ["1 cm", "23 cm", "12 cm"], c: 0, e: "|12 − 11| = 1 cm." },
        { q: "Cum se scrie rezultatul unei măsurări?", o: ["x̄ ± Δx̄", "doar x̄", "x̄ · Δx̄"], c: 0, e: "Valoarea medie plus‑minus eroarea absolută medie." },
        { q: "Înainte de a calcula media, ce faci cu o valoare evident greșită?", o: ["o elimini", "o dublezi", "o pui de două ori"], c: 0, e: "Valorile cu erori grosolane nu intră în medie." },
        { q: "Un instrument e mai precis când cea mai mică diviziune este:", o: ["mai mică", "mai mare", "nu contează"], c: 0, e: "Diviziuni mai mici înseamnă erori de citire mai mici." }
      ]
    },
    {
      id: "u1-l10", unit: 1, n: 10, pages: "36–39", title: "Determinarea indirectă a ariei și a volumului",
      intro: "Nu avem un „ariametru” sau un „volumetru” pentru cutii. Măsurăm <b>lungimi</b> și calculăm aria și volumul cu formule.",
      blocks: [
        { t: "text", h: "Măsurare directă și indirectă", html: "<p><b>Direct</b> înseamnă că citești rezultatul pe instrument (lungimea pe riglă). <b>Indirect</b> înseamnă că măsori alte mărimi și <b>calculezi</b>. Pentru un dreptunghi: A = L · l. Pentru un pătrat: A = l². Pentru un cerc: A = π · r².</p>", key: "Volumul unui paralelipiped (cutie): <b>V = a · b · c</b>. Al unui cub: <b>V = a³</b>." },
        { t: "sim", sim: "cutie", h: "Construiește cutia din cubulețe", html: "<p>Fiecare cubuleț are 1 cm³. Schimbă lungimea, lățimea și înălțimea și numără straturile.</p>" },
        { t: "facts", items: [["1 dm³ = 1 L", "o cutie cu latura de 10 cm ține exact un litru"], ["V = a³", "un cub cu latura de 2 cm are 8 cm³, nu 6!"]] }
      ],
      quiz: [
        { q: "O cutie are 4 cm, 3 cm și 2 cm. Ce volum are?", o: ["24 cm³", "9 cm³", "14 cm³"], c: 0, e: "V = 4 · 3 · 2 = 24 cm³." },
        { q: "Un cub are latura de 3 cm. Ce volum are?", o: ["27 cm³", "9 cm³", "18 cm³"], c: 0, e: "V = 3 · 3 · 3 = 27 cm³." },
        { q: "Când calculezi aria unei mese din lungime și lățime, măsurarea ariei este:", o: ["indirectă", "directă", "imposibilă"], c: 0, e: "Ai măsurat direct lungimi și ai calculat aria." },
        { q: "Aria unui pătrat cu latura de 7 m este:", o: ["49 m²", "28 m²", "14 m²"], c: 0, e: "A = 7 · 7 = 49 m²." },
        { q: "Câți litri încap într‑un acvariu de 50 cm × 20 cm × 30 cm?", o: ["30 L", "100 L", "3 L"], c: 0, e: "V = 50 · 20 · 30 = 30 000 cm³ = 30 dm³ = 30 L." }
      ]
    }
  ]
};
