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
    },
    {
      id: "u2-l1", unit: 2, n: 1, pages: "44–47", title: "Corp, mobil, reper, sistem de referință",
      intro: "Stai liniștit în bancă. Te miști sau nu? Răspunsul depinde de <b>față de ce</b> te uiți: față de clasă stai, dar împreună cu Pământul zbori în jurul Soarelui!",
      blocks: [
        { t: "text", h: "Corp și mobil", html: "<p>Un <b>corp</b> este orice obiect sau ființă: o minge, o mașină, un om. Când ne interesează doar <b>unde se află</b>, îl desenăm ca un punct și îl numim <b>mobil</b>. Nu ne pasă ce culoare sau masă are, ci doar poziția lui.</p>" },
        { t: "text", h: "Reper și sistem de referință", html: "<p>Un <b>reper</b> este un corp ales ca punct de comparație: gara, un copac, banca ta. <b>Sistemul de referință</b> = reperul + o riglă (axe) pentru a măsura poziția + un ceas pentru a măsura timpul.</p>", key: "Mișcarea și repausul sunt <b>relative</b>: depind de reperul ales." },
        { t: "sim", sim: "reper", h: "Privește din gară, apoi din tren", html: "<p>Apasă pe cele două butoane și vezi cine „se mișcă”.</p>" },
        { t: "facts", items: [["30 km/s", "viteza Pământului în jurul Soarelui: și tu, stând în bancă, te miști cu ea"], ["Copilul din mașină", "stă pe loc față de scaun, dar se mișcă față de drum"]] }
      ],
      quiz: [
        { q: "Un călător stă pe scaun într‑un tren care merge. Față de tren, călătorul este:", o: ["în repaus", "în mișcare", "nu se poate spune"], c: 0, e: "Poziția lui față de tren nu se schimbă." },
        { q: "Același călător, față de gară, este:", o: ["în mișcare", "în repaus", "nu se poate spune"], c: 0, e: "Se îndepărtează de gară odată cu trenul." },
        { q: "Ce înseamnă mobil în fizică?", o: ["un corp la care ne interesează doar poziția", "un telefon", "un corp foarte mic"], c: 0, e: "Mobilul este un model: păstrăm doar poziția corpului." },
        { q: "Un sistem de referință are:", o: ["reper, axe de coordonate și ceas", "doar un reper", "doar un ceas"], c: 0, e: "Ai nevoie de un reper, de axe pentru poziție și de un ceas." },
        { q: "Mișcarea este relativă pentru că:", o: ["depinde de reperul ales", "toate corpurile stau pe loc", "nu se poate măsura"], c: 0, e: "Același corp poate sta pe loc față de un reper și se poate mișca față de altul." }
      ]
    },
    {
      id: "u2-l2", unit: 2, n: 2, pages: "48–49", title: "Mișcare și repaus. Traiectoria",
      intro: "Avionul lasă pe cer o dâră albă. Dâra arată tot drumul avionului: aceasta este <b>traiectoria</b>.",
      blocks: [
        { t: "text", h: "În mișcare sau în repaus?", html: "<p>Un corp este în <b>repaus</b> dacă poziția lui față de reper nu se schimbă. Este în <b>mișcare</b> dacă, la momente diferite, ocupă poziții diferite.</p>" },
        { t: "text", h: "Traiectoria", html: "<p><b>Traiectoria</b> este linia formată de toate punctele prin care trece mobilul. Poate fi <b>rectilinie</b> (dreaptă), <b>circulară</b> (cerc) sau <b>curbilinie</b> (curbă).</p>", key: "Traiectoria = drumul lăsat de mobil, ca urma unui creion." },
        { t: "sim", sim: "traiectorii", h: "Desenează traiectoria", html: "<p>Alege un tip de mișcare și urmărește urma lăsată de bilă.</p>" },
        { t: "facts", items: [["Dâra avionului", "este o traiectorie aproape rectilinie, vizibilă pe cer"], ["Roata", "un punct de pe marginea ei descrie un cerc față de axul roții"]] }
      ],
      quiz: [
        { q: "Traiectoria vârfului unui ac de ceasornic este:", o: ["circulară", "rectilinie", "nu are traiectorie"], c: 0, e: "Vârful acului se rotește pe un cerc." },
        { q: "O minge aruncată la coș are traiectoria:", o: ["curbilinie", "rectilinie", "circulară"], c: 0, e: "Mingea urcă și coboară pe o curbă." },
        { q: "Un lift care urcă are traiectoria:", o: ["rectilinie", "circulară", "curbilinie"], c: 0, e: "Liftul urcă pe o linie dreaptă, verticală." },
        { q: "Traiectoria este:", o: ["linia formată de pozițiile succesive ale mobilului", "viteza mobilului", "timpul mișcării"], c: 0, e: "Toate punctele prin care trece mobilul formează traiectoria." },
        { q: "Un corp este în repaus față de un reper dacă:", o: ["poziția lui față de reper nu se schimbă", "este foarte greu", "are viteză mare"], c: 0, e: "Repaus înseamnă aceeași poziție în tot timpul." }
      ]
    },
    {
      id: "u2-l3", unit: 2, n: 3, pages: "50–51", title: "Distanța parcursă. Durata mișcării",
      intro: "Pe marginea drumului sunt <b>borne kilometrice</b>. Ele te ajută să afli cât ai mers. Ceasul îți spune cât timp ai mers.",
      blocks: [
        { t: "text", h: "Distanța", html: "<p><b>Distanța parcursă</b> (d) este lungimea traiectoriei. Pe un drum drept o afli scăzând: <b>d = x₂ − x₁</b> (borna de la sosire minus borna de la plecare). Se măsoară în <b>metri</b>.</p>" },
        { t: "text", h: "Durata", html: "<p><b>Durata</b> (Δt) este timpul cât a ținut mișcarea: <b>Δt = t₂ − t₁</b> (ora sosirii minus ora plecării). Se măsoară în <b>secunde</b>.</p>", key: "Δ (delta) înseamnă „diferența dintre două valori”." },
        { t: "sim", sim: "borne", h: "Calculează singur", html: "<p>Mașina pleacă de la o bornă și ajunge la alta. Calculează distanța și durata, apoi verifică.</p>" }
      ],
      quiz: [
        { q: "Pleci de la borna km 25 și ajungi la km 85. Ce distanță ai parcurs?", o: ["60 km", "110 km", "85 km"], c: 0, e: "d = 85 − 25 = 60 km." },
        { q: "Pleci la 8:15 și ajungi la 9:45. Cât a durat drumul?", o: ["1 h 30 min", "1 h 15 min", "2 h"], c: 0, e: "De la 8:15 la 9:45 sunt 90 de minute." },
        { q: "Unitatea de măsură în SI pentru durată este:", o: ["secunda", "ora", "minutul"], c: 0, e: "În Sistemul Internațional timpul se măsoară în secunde." },
        { q: "Câte secunde are o oră?", o: ["3600", "60", "1000"], c: 0, e: "60 min · 60 s = 3600 s." },
        { q: "Distanța parcursă este:", o: ["lungimea traiectoriei", "ora la care pleci", "viteza"], c: 0, e: "Distanța = cât de lung e drumul făcut." }
      ]
    },
    {
      id: "u2-l4", unit: 2, n: 4, pages: "52–53", title: "Viteza medie",
      intro: "Doi colegi aleargă 100 m. Cine e mai rapid? Cel care termină <b>în mai puțin timp</b>. Viteza ne spune cât de repede se mișcă un corp.",
      blocks: [
        { t: "sim", sim: "cursa", h: "Cursa de 100 m", html: "<p>Pornește cursa și vezi cine ajunge primul.</p>" },
        { t: "text", h: "Formula vitezei", html: "<p><b>Viteza medie</b> = distanța : timpul. <b>v = d / Δt</b>. Unitatea în SI este <b>metru pe secundă (m/s)</b>: un corp cu viteza de 1 m/s parcurge 1 metru în fiecare secundă.</p>", key: "<b>v = d / Δt</b>. Mai multă distanță în același timp = viteză mai mare." },
        { t: "sim", sim: "masina", h: "Conduce tu mașina", html: "<p>Schimbă distanța și timpul și vezi cum se schimbă viteza.</p>" },
        { t: "text", h: "Din km/h în m/s", html: "<p>Vitezometrul mașinii arată <b>km/h</b>. 1 km/h = 1000 m : 3600 s. Ca să transformi km/h în m/s, <b>împarți la 3,6</b>. Invers, înmulțești cu 3,6.</p>" },
        { t: "sim", sim: "kmh", h: "Convertorul de viteze", html: "" },
        { t: "facts", items: [["300 000 km/s", "viteza luminii, cea mai mare viteză posibilă"], ["peste 100 km/h", "ghepardul, cel mai rapid animal pe uscat"], ["465 m/s", "viteza unui punct de pe Ecuator, din cauza rotației Pământului"]] }
      ],
      quiz: [
        { q: "Un biciclist parcurge 100 m în 20 s. Ce viteză medie are?", o: ["5 m/s", "2000 m/s", "80 m/s"], c: 0, e: "v = 100 : 20 = 5 m/s." },
        { q: "Cât înseamnă 72 km/h în m/s?", o: ["20 m/s", "72 m/s", "259 m/s"], c: 0, e: "72 : 3,6 = 20 m/s." },
        { q: "Cât înseamnă 10 m/s în km/h?", o: ["36 km/h", "10 km/h", "100 km/h"], c: 0, e: "10 · 3,6 = 36 km/h." },
        { q: "Doi alergători fac 100 m. Ana în 14 s, Dan în 16 s. Cine are viteza mai mare?", o: ["Ana", "Dan", "au aceeași viteză"], c: 0, e: "Aceeași distanță în timp mai scurt înseamnă viteză mai mare." },
        { q: "O mașină merge 2 ore cu viteza medie de 60 km/h. Ce distanță parcurge?", o: ["120 km", "30 km", "62 km"], c: 0, e: "d = v · t = 60 · 2 = 120 km." }
      ]
    },
    {
      id: "u2-l5", unit: 2, n: 5, pages: "54–56", title: "Mișcarea rectilinie uniformă. Graficul mișcării",
      intro: "Un tren pe o linie dreaptă, cu viteză constantă, parcurge în fiecare minut aceeași distanță. Mișcarea lui este <b>rectilinie și uniformă</b>.",
      blocks: [
        { t: "text", h: "Uniformă înseamnă „la fel”", html: "<p>Mișcarea este <b>rectilinie uniformă</b> când traiectoria e o dreaptă și mobilul parcurge <b>distanțe egale în intervale de timp egale</b>. Viteza rămâne mereu aceeași.</p>" },
        { t: "sim", sim: "treimasini", h: "Trei feluri de a merge", html: "<p>Punctele arată unde e fiecare mașină după fiecare secundă. La mișcarea uniformă punctele sunt la distanțe egale.</p>" },
        { t: "text", h: "Graficul distanță‑timp", html: "<p>Pe axa orizontală punem <b>timpul</b>, pe cea verticală <b>distanța</b> (sau coordonata x). La mișcarea uniformă graficul este o <b>linie dreaptă</b>. Cu cât linia urcă mai abrupt, cu atât viteza e mai mare.</p>", key: "Mișcare uniformă: <b>d = v · t</b>, iar graficul d(t) este o dreaptă." },
        { t: "sim", sim: "grafic", h: "Ana și Mihai pe biciclete", html: "<p>Ana merge cu 4 m/s, Mihai cu 2 m/s. Urmărește cum se desenează graficul.</p>" }
      ],
      quiz: [
        { q: "În mișcarea rectilinie uniformă, viteza:", o: ["rămâne constantă", "crește mereu", "scade mereu"], c: 0, e: "Uniform înseamnă distanțe egale în timpi egali, deci viteză constantă." },
        { q: "Pe un grafic distanță‑timp, mișcarea uniformă apare ca:", o: ["o linie dreaptă", "un cerc", "o linie în zig‑zag"], c: 0, e: "Distanța crește la fel în fiecare secundă, deci punctele stau pe o dreaptă." },
        { q: "Două drepte pe același grafic d(t). Cea mai abruptă arată mobilul:", o: ["mai rapid", "mai lent", "oprit"], c: 0, e: "În același timp parcurge o distanță mai mare." },
        { q: "O bilă parcurge 2 cm în fiecare secundă. După 5 s a parcurs:", o: ["10 cm", "7 cm", "2,5 cm"], c: 0, e: "d = 2 · 5 = 10 cm." },
        { q: "Un mobil oprit are graficul d(t):", o: ["o linie orizontală", "o linie verticală", "o linie care urcă"], c: 0, e: "Timpul trece, dar distanța nu se schimbă." }
      ]
    },
    {
      id: "u2-l6", unit: 2, n: 6, pages: "57–59", title: "Pornirea și oprirea unui corp. Accelerația medie",
      intro: "O mașină pornește de la semafor. La început stă, apoi merge tot mai repede. Cât de repede crește viteza ne spune <b>accelerația</b>.",
      blocks: [
        { t: "text", h: "Accelerația", html: "<p><b>Accelerația medie</b> arată cât se schimbă viteza într‑o secundă: <b>a = Δv / Δt</b>. Unitatea în SI este <b>m/s²</b>. O accelerație de 2 m/s² înseamnă că viteza crește cu 2 m/s în fiecare secundă.</p>", key: "<b>a = Δv / Δt</b>. Viteza crește: a pozitivă. Viteza scade (frânare): a negativă." },
        { t: "sim", sim: "acceleratie", h: "Apasă pedala", html: "<p>Alege accelerația, pornește mașina, apoi încearcă și frâna.</p>" },
        { t: "text", h: "Când e accelerația zero?", html: "<p>Dacă viteza nu se schimbă (mișcare rectilinie uniformă), accelerația este <b>zero</b>. Atenție: și când mergi cu aceeași viteză în cerc ai accelerație, pentru că se schimbă <b>direcția</b>.</p>" },
        { t: "facts", items: [["0–70 km/h", "ghepardul ajunge la această viteză mai repede decât multe mașini"], ["Ceasul atomic", "greșește cam o secundă la 300 000 de ani"]] }
      ],
      quiz: [
        { q: "O mașină ajunge de la 0 la 20 m/s în 10 s. Accelerația medie este:", o: ["2 m/s²", "200 m/s²", "10 m/s²"], c: 0, e: "a = 20 : 10 = 2 m/s²." },
        { q: "Unitatea de măsură a accelerației în SI este:", o: ["m/s²", "m/s", "km/h"], c: 0, e: "Metru pe secundă la pătrat." },
        { q: "Un tren merge pe linie dreaptă cu viteza constantă de 30 m/s. Accelerația lui este:", o: ["0", "30 m/s²", "1 m/s²"], c: 0, e: "Viteza nu se schimbă, deci accelerația e zero." },
        { q: "Când o mașină frânează, accelerația este:", o: ["negativă", "pozitivă", "zero"], c: 0, e: "Viteza scade, deci Δv este negativ." },
        { q: "„a = 3 m/s²” înseamnă că:", o: ["viteza crește cu 3 m/s în fiecare secundă", "mobilul merge 3 m", "viteza este 3 m/s"], c: 0, e: "Accelerația spune cât crește viteza într‑o secundă." }
      ]
    },
    {
      id: "u2-l7", unit: 2, n: 7, pages: "60–61", title: "Inerția",
      intro: "În autobuz, când șoferul frânează brusc, te „arunci” înainte. Nimeni nu te împinge! E <b>inerția</b> corpului tău.",
      blocks: [
        { t: "text", h: "Ce este inerția", html: "<p><b>Inerția</b> este proprietatea corpurilor de a‑și păstra starea: dacă stau, vor să stea; dacă se mișcă, vor să meargă mai departe la fel. Se opun oricărei schimbări.</p>", key: "Un corp nu își schimbă singur starea de mișcare. Are nevoie de o acțiune din exterior." },
        { t: "sim", sim: "inertie", h: "Pasagerul din autobuz", html: "<p>Pornește și frânează autobuzul. Privește cum se înclină pasagerul.</p>" },
        { t: "text", h: "De ce depinde inerția", html: "<p>Un cub de <b>fier</b> are inerția mai mare decât un cub de lemn la fel de mare. Un cub de fier mare are inerția mai mare decât unul mic. Corpurile cu inerție mare sunt greu de pornit și greu de oprit.</p>" },
        { t: "facts", items: [["Centura de siguranță", "te ține pe scaun când mașina frânează brusc"], ["Bara de remorcare", "o mașină trasă cu bară nu lovește mașina din față la frânare, cum s‑ar întâmpla cu un cablu"]] }
      ],
      quiz: [
        { q: "Autobuzul pornește brusc. Pasagerii se înclină:", o: ["înapoi", "înainte", "nu se înclină"], c: 0, e: "Corpul lor tinde să rămână pe loc, în timp ce autobuzul pleacă." },
        { q: "La sfârșitul unei curse de 50 m nu te poți opri pe loc din cauza:", o: ["inerției", "greutății", "temperaturii"], c: 0, e: "Corpul tinde să își păstreze mișcarea." },
        { q: "Care are inerția mai mare?", o: ["un cub de fier", "un cub de lemn la fel de mare", "au aceeași inerție"], c: 0, e: "Fierul face cubul mai greu de pornit și de oprit." },
        { q: "Centura de siguranță ne protejează de efectele:", o: ["inerției", "luminii", "sunetului"], c: 0, e: "La frânare corpul continuă să meargă înainte; centura îl oprește." },
        { q: "Inerția este:", o: ["tendința corpurilor de a‑și păstra starea de mișcare sau de repaus", "o forță", "viteza corpului"], c: 0, e: "Este o proprietate a tuturor corpurilor." }
      ]
    },
    {
      id: "u2-l8", unit: 2, n: 8, pages: "62–63", title: "Masa, măsura inerției",
      intro: "Un cărucior gol pornește ușor. Unul plin cu cutii pornește greu. Ce le deosebește? <b>Masa</b>.",
      blocks: [
        { t: "sim", sim: "carucioare", h: "Împinge cărucioarele", html: "<p>Ambele primesc aceeași împingere. Care pleacă mai repede?</p>" },
        { t: "text", h: "Ce este masa", html: "<p><b>Masa</b> (m) este mărimea fizică ce măsoară inerția. Cu cât masa e mai mare, cu atât corpul e mai greu de pornit și de oprit. Unitatea în SI este <b>kilogramul (kg)</b>.</p>", key: "1 kg = 1000 g · 1 g = 1000 mg · 1 t (tonă) = 1000 kg · 1 q (chintal) = 100 kg." },
        { t: "facts", items: [["5 mg", "masa unei furnici"], ["2 g", "cea mai mică pasăre, o specie de colibri din Cuba"], ["0,5 kg", "o minge de fotbal"], ["1 g", "masa unui centimetru cub de apă"]] }
      ],
      quiz: [
        { q: "Masa este măsura:", o: ["inerției", "vitezei", "temperaturii"], c: 0, e: "Masa arată cât de mare este inerția unui corp." },
        { q: "Câte grame are un kilogram?", o: ["1000", "100", "10"], c: 0, e: "1 kg = 1000 g." },
        { q: "2,5 t înseamnă:", o: ["2500 kg", "250 kg", "25 kg"], c: 0, e: "1 t = 1000 kg, deci 2,5 t = 2500 kg." },
        { q: "Împingi la fel de tare un cărucior de 10 kg și unul de 40 kg. Care pornește mai ușor?", o: ["cel de 10 kg", "cel de 40 kg", "la fel"], c: 0, e: "Masa mai mică înseamnă inerție mai mică." },
        { q: "350 g înseamnă:", o: ["0,35 kg", "3,5 kg", "35 kg"], c: 0, e: "350 : 1000 = 0,35 kg." }
      ]
    },
    {
      id: "u2-l9", unit: 2, n: 9, pages: "64–65", title: "Măsurarea masei. Cântărirea",
      intro: "La piață, vânzătorul pune marfa pe un taler și greutăți pe celălalt. Când talerele stau la același nivel, află masa. Asta este <b>cântărirea</b>.",
      blocks: [
        { t: "text", h: "Balanța", html: "<p><b>Balanța</b> compară masa unui corp cu <b>mase marcate</b> (etaloane). Pui corpul pe un taler și mase marcate pe celălalt până când balanța stă în echilibru. Masa corpului = suma maselor marcate.</p>", key: "Eroarea la cântărire este egală cu cea mai mică masă marcată folosită." },
        { t: "sim", sim: "balanta", h: "Cântărește mărul", html: "<p>Pune mase marcate pe talerul din dreapta până ajungi la echilibru.</p>" },
        { t: "facts", items: [["Cântarul de bucătărie", "arată direct masa pe un ecran"], ["Balanța de farmacie", "folosește mase marcate foarte mici, de miligrame, pentru precizie"]] }
      ],
      quiz: [
        { q: "Balanța este în echilibru cu 200 g + 100 g + 20 g pe taler. Masa corpului este:", o: ["320 g", "300 g", "220 g"], c: 0, e: "200 + 100 + 20 = 320 g." },
        { q: "Ce instrument folosim pentru a măsura masa?", o: ["balanța", "rigla", "cronometrul"], c: 0, e: "Masa se măsoară cu balanța sau cântarul." },
        { q: "Dacă cea mai mică masă marcată folosită e de 10 g, eroarea cântăririi este:", o: ["10 g", "1 g", "100 g"], c: 0, e: "Eroarea este egală cu cel mai mic etalon folosit." },
        { q: "Talerul cu marfa stă mai jos. Ce faci?", o: ["adaugi mase marcate", "scoți mase marcate", "nimic"], c: 0, e: "Marfa e mai grea, deci mai pui mase pe celălalt taler." },
        { q: "Masele marcate se mai numesc:", o: ["etaloane", "repere", "mobile"], c: 0, e: "Sunt mase cunoscute cu care comparăm." }
      ]
    },
    {
      id: "u2-l10", unit: 2, n: 10, pages: "66–67", title: "Densitatea",
      intro: "Un kilogram de fier și un kilogram de pene au aceeași masă. Dar penele ocupă un sac întreg, iar fierul încape în palmă. Diferența este <b>densitatea</b>.",
      blocks: [
        { t: "text", h: "Ce este densitatea", html: "<p><b>Densitatea</b> (ρ, citit „ro”) arată câtă masă este într‑o unitate de volum: <b>ρ = m / V</b>. Unitatea în SI este <b>kg/m³</b>; se folosește des și <b>g/cm³</b>.</p>", key: "<b>ρ = m / V</b>. 1 g/cm³ = 1000 kg/m³. Apa are densitatea 1 g/cm³." },
        { t: "sim", sim: "densitate", h: "Plutește sau se scufundă?", html: "<p>Toate cuburile au același volum. Pune‑le pe rând în apă.</p>" },
        { t: "text", h: "Lichidele se așază în straturi", html: "<p>Dacă torni miere, apă și ulei în același pahar, mierea (cea mai densă) ajunge jos, apoi apa, iar uleiul (cel mai puțin dens) stă deasupra.</p>" },
        { t: "facts", items: [["Gheața plutește", "are densitatea mai mică decât apa, cam 0,92 g/cm³"], ["Aurul", "19,3 g/cm³: un cub de 1 dm³ ar avea aproape 20 kg"]] }
      ],
      quiz: [
        { q: "Un corp are masa 270 g și volumul 100 cm³. Densitatea lui este:", o: ["2,7 g/cm³", "27 g/cm³", "370 g/cm³"], c: 0, e: "ρ = 270 : 100 = 2,7 g/cm³ (aluminiu)." },
        { q: "Un corp plutește pe apă dacă densitatea lui este:", o: ["mai mică decât a apei", "mai mare decât a apei", "orice"], c: 0, e: "Corpurile mai puțin dense decât apa plutesc." },
        { q: "Cât înseamnă 2,7 g/cm³ în kg/m³?", o: ["2700 kg/m³", "27 kg/m³", "0,0027 kg/m³"], c: 0, e: "1 g/cm³ = 1000 kg/m³." },
        { q: "Ce masă are 1 litru de apă?", o: ["1 kg", "1 g", "10 kg"], c: 0, e: "1 L = 1000 cm³, iar fiecare cm³ de apă are 1 g." },
        { q: "Uleiul stă deasupra apei pentru că:", o: ["are densitatea mai mică", "are masa mai mare", "este mai cald"], c: 0, e: "Lichidul mai puțin dens urcă deasupra." }
      ]
    },
    {
      id: "u2-l11", unit: 2, n: 11, pages: "70–71", title: "Interacțiunea și efectele ei",
      intro: "Lovești mingea cu piciorul: mingea zboară, dar și piciorul tău simte lovitura. Corpurile acționează <b>unul asupra celuilalt</b>.",
      blocks: [
        { t: "text", h: "Interacțiunea", html: "<p><b>Interacțiunea</b> este acțiunea reciprocă dintre două corpuri. Se poate face <b>prin contact</b> (împingi o ușă) sau <b>la distanță</b> (magnetul atrage un cui, Pământul atrage mărul).</p>" },
        { t: "text", h: "Efectele interacțiunii", html: "<p><b>Efect dinamic</b>: se schimbă mișcarea corpului (pornește, se oprește, își schimbă direcția). <b>Efect static</b>: corpul se deformează (resortul se comprimă, plastilina se turtește).</p>", key: "Dinamic = se schimbă mișcarea. Static = se schimbă forma." },
        { t: "sim", sim: "interactiune", h: "Vezi cele două efecte", html: "" }
      ],
      quiz: [
        { q: "Mingea lovită de perete își schimbă sensul. Acesta este un efect:", o: ["dinamic", "static", "termic"], c: 0, e: "S‑a schimbat starea de mișcare." },
        { q: "Un resort comprimat arată un efect:", o: ["static", "dinamic", "luminos"], c: 0, e: "Resortul s‑a deformat." },
        { q: "Pământul atrage un măr. Interacțiunea este:", o: ["la distanță", "prin contact", "nu există"], c: 0, e: "Atracția Pământului se face prin câmpul gravitațional, fără atingere." },
        { q: "Când lovești mingea, piciorul simte lovitura pentru că:", o: ["interacțiunea este reciprocă", "mingea e caldă", "piciorul e mai mare"], c: 0, e: "Ambele corpuri acționează unul asupra celuilalt." },
        { q: "Care este o interacțiune prin contact?", o: ["împingi o ladă", "magnetul atrage un cui", "Pământul atrage Luna"], c: 0, e: "Mâna atinge lada." }
      ]
    },
    {
      id: "u2-l12", unit: 2, n: 12, pages: "72–73", title: "Forța",
      intro: "Cât de tare împingi? În ce parte? Ambele întrebări au răspuns într‑o singură mărime: <b>forța</b>.",
      blocks: [
        { t: "text", h: "Ce este forța", html: "<p><b>Forța</b> (F) arată cât de puternică este o interacțiune și <b>în ce direcție</b> acționează. O desenăm ca o <b>săgeată</b>: lungimea arată mărimea, vârful arată sensul. Unitatea în SI este <b>newtonul (N)</b>, după Isaac Newton.</p>", key: "1 kN = 1000 N · 1 mN = 0,001 N. Forța se măsoară cu <b>dinamometrul</b>." },
        { t: "sim", sim: "dinamometru", h: "Dinamometrul", html: "<p>Agață corpuri diferite și citește forța pe scală.</p>" },
        { t: "facts", items: [["Cam 1 N", "forța cu care Pământul atrage o ciocolată de 100 g"], ["Isaac Newton", "a explicat în 1687 legile mișcării și atracția universală"]] }
      ],
      quiz: [
        { q: "Unitatea de măsură a forței în SI este:", o: ["newtonul", "kilogramul", "metrul"], c: 0, e: "Forța se măsoară în newtoni (N)." },
        { q: "Instrumentul pentru măsurarea forței este:", o: ["dinamometrul", "balanța", "termometrul"], c: 0, e: "Dinamometrul are un resort care se alungește sub acțiunea forței." },
        { q: "2 kN înseamnă:", o: ["2000 N", "200 N", "20 N"], c: 0, e: "1 kN = 1000 N." },
        { q: "Forța se reprezintă prin:", o: ["o săgeată", "un punct", "un cerc"], c: 0, e: "Săgeata arată și mărimea, și direcția, și sensul." },
        { q: "Cu cât agăți un corp mai greu de dinamometru, resortul:", o: ["se alungește mai mult", "se scurtează", "rămâne la fel"], c: 0, e: "Forța mai mare produce o deformare mai mare." }
      ]
    },
    {
      id: "u2-l13", unit: 2, n: 13, pages: "74–75", title: "Exemple de forțe: greutatea, forța elastică, frecarea",
      intro: "Trei forțe pe care le întâlnești zilnic: cea care te ține pe pământ, cea din arcul trambulinei și cea care oprește o minge pe iarbă.",
      blocks: [
        { t: "text", h: "Greutatea", html: "<p><b>Greutatea</b> (G) este forța cu care Pământul atrage un corp. Este orientată <b>vertical, în jos</b>.</p>" },
        { t: "text", h: "Forța elastică", html: "<p>Apare într‑un corp elastic deformat (resort, elastic, trambulină) și încearcă să‑l aducă la forma inițială. Cu cât îl întinzi mai mult, cu atât trage mai tare: <b>Fe = k · Δl</b>, unde k este constanta de elasticitate (N/m).</p>" },
        { t: "text", h: "Forța de frecare", html: "<p>Apare când un corp alunecă pe altul și <b>se opune alunecării</b>. Pe suprafețe netede (gheață) este mică, pe suprafețe aspre (covor) este mare.</p>", key: "Greutatea trage în jos. Forța elastică readuce forma. Frecarea frânează alunecarea." },
        { t: "sim", sim: "frecare", h: "Împinge lada", html: "<p>Lada pornește de fiecare dată la fel. Unde alunecă cel mai departe?</p>" },
        { t: "facts", items: [["Iarna", "se presară nisip pe gheață ca să crească frecarea"], ["Rulmenții", "înlocuiesc alunecarea cu rostogolirea și micșorează frecarea"]] }
      ],
      quiz: [
        { q: "Greutatea este orientată:", o: ["vertical, în jos", "orizontal", "vertical, în sus"], c: 0, e: "Pământul atrage corpurile spre centrul său." },
        { q: "Un resort cu k = 100 N/m e alungit cu 0,1 m. Forța elastică este:", o: ["10 N", "100 N", "1000 N"], c: 0, e: "Fe = 100 · 0,1 = 10 N." },
        { q: "Unde este frecarea cea mai mică?", o: ["pe gheață", "pe covor", "pe asfalt"], c: 0, e: "Gheața este foarte netedă." },
        { q: "De ce se presară nisip pe trotuarul înghețat?", o: ["ca să crească frecarea", "ca să topească gheața", "ca să scadă frecarea"], c: 0, e: "Cu frecare mai mare nu alunecăm." },
        { q: "Forța elastică tinde să:", o: ["aducă corpul la forma inițială", "îl deformeze mai mult", "îl încălzească"], c: 0, e: "Resortul întins trage înapoi, cel comprimat împinge înapoi." }
      ]
    },
    {
      id: "u2-l14", unit: 2, n: 14, pages: "76–79", title: "Relația dintre masă și greutate",
      intro: "Un astronaut de 80 kg pe Lună are tot 80 kg. Dar acolo sare de șase ori mai sus. De ce? Pentru că acolo <b>greutatea</b> lui e mai mică.",
      blocks: [
        { t: "text", h: "Masă sau greutate?", html: "<p><b>Masa</b> măsoară inerția, se măsoară în <b>kg</b> și este aceeași peste tot. <b>Greutatea</b> este o forță, se măsoară în <b>N</b>, are direcție și depinde de locul în care te afli.</p>" },
        { t: "text", h: "Formula", html: "<p><b>G = m · g</b>, unde g este accelerația gravitațională. Pe Pământ g ≈ 9,8 N/kg (în probleme se rotunjește adesea la 10 N/kg).</p>", key: "<b>G = m · g</b>. Masa nu se schimbă, greutatea depinde de g." },
        { t: "sim", sim: "planete", h: "Cântărește‑te pe alte planete", html: "<p>Alege masa copilului și planeta.</p>" },
        { t: "facts", items: [["Pe Lună", "g ≈ 1,6 N/kg, de 6 ori mai mic decât pe Pământ"], ["Pe Jupiter", "g ≈ 24,8 N/kg: te‑ai simți de 2,5 ori mai greu"]] }
      ],
      quiz: [
        { q: "Ce greutate are pe Pământ un corp de 5 kg (g = 10 N/kg)?", o: ["50 N", "5 N", "0,5 N"], c: 0, e: "G = 5 · 10 = 50 N." },
        { q: "Un astronaut de 60 kg merge pe Lună. Masa lui acolo este:", o: ["60 kg", "10 kg", "360 kg"], c: 0, e: "Masa nu depinde de loc." },
        { q: "Greutatea se măsoară în:", o: ["newtoni", "kilograme", "metri"], c: 0, e: "Greutatea este o forță." },
        { q: "Un corp are greutatea 200 N (g = 10 N/kg). Masa lui este:", o: ["20 kg", "2000 kg", "200 kg"], c: 0, e: "m = G : g = 200 : 10 = 20 kg." },
        { q: "Care se schimbă de la o planetă la alta?", o: ["greutatea", "masa", "amândouă"], c: 0, e: "g diferă de la planetă la planetă, deci și greutatea." }
      ]
    },
    {
      id: "u3-l1", unit: 3, n: 1, pages: "84–85", title: "Stare termică. Contact termic. Echilibru termic",
      intro: "Pui o lingură rece în ceai fierbinte. După un timp lingura e caldă, iar ceaiul s‑a răcit puțin. Ce s‑a întâmplat?",
      blocks: [
        { t: "text", h: "Starea termică", html: "<p><b>Starea termică</b> arată cât de cald sau de rece este un corp. Când două corpuri se ating, spunem că sunt în <b>contact termic</b>.</p>" },
        { t: "text", h: "Echilibrul termic", html: "<p>Căldura trece singură de la corpul <b>mai cald</b> la corpul <b>mai rece</b>. Cel cald se răcește, cel rece se încălzește, până ajung la fel de calde. Atunci sunt în <b>echilibru termic</b>.</p>", key: "Căldura trece de la cald la rece, până la echilibru termic." },
        { t: "sim", sim: "echilibru", h: "Paharul fierbinte în apă rece", html: "<p>Pune paharul în vas și urmărește cele două termometre.</p>" },
        { t: "facts", items: [["Mâna te poate păcăli", "o mână ținută în apă rece simte apa călduță ca fiind caldă"], ["Timp de relaxare", "timpul până la echilibrul termic; depinde de materiale"]] }
      ],
      quiz: [
        { q: "Ce se întâmplă cu un pahar cu apă fierbinte lăsat în cameră?", o: ["se răcește până la temperatura camerei", "se încălzește mai tare", "rămâne fierbinte"], c: 0, e: "Cedează căldură aerului până la echilibru termic." },
        { q: "Căldura trece singură:", o: ["de la corpul cald la cel rece", "de la corpul rece la cel cald", "nu trece"], c: 0, e: "Întotdeauna de la cald la rece." },
        { q: "Două corpuri sunt în echilibru termic când:", o: ["au aceeași temperatură", "au aceeași masă", "au același volum"], c: 0, e: "Nu mai trece căldură între ele." },
        { q: "Corpurile care se ating și pot schimba căldură sunt în:", o: ["contact termic", "repaus", "echilibru mecanic"], c: 0, e: "Contactul termic permite trecerea căldurii." },
        { q: "De ce nu e bine să apreciem temperatura doar cu mâna?", o: ["simțurile ne pot înșela", "mâna e prea mică", "mâna nu simte nimic"], c: 0, e: "Senzația depinde de ce ai atins înainte. Folosim termometrul." }
      ]
    },
    {
      id: "u3-l2", unit: 3, n: 2, pages: "86–87", title: "Temperatura. Termometrul. Scări de temperatură",
      intro: "Ca să nu ne certăm dacă afară e „cald” sau „răcoare”, măsurăm cu un număr: <b>temperatura</b>.",
      blocks: [
        { t: "text", h: "Temperatura și termometrul", html: "<p><b>Temperatura</b> este mărimea fizică ce arată starea termică a unui corp. Se măsoară cu <b>termometrul</b>. În termometrul cu lichid, lichidul se dilată când se încălzește și urcă în tub.</p>" },
        { t: "text", h: "Scara Celsius și scara Kelvin", html: "<p>Pe scara <b>Celsius</b> (°C), gheața se topește la <b>0 °C</b> și apa fierbe la <b>100 °C</b>. Scara <b>Kelvin</b> (K) este scara oamenilor de știință: pornește de la cea mai mică temperatură posibilă, 0 K. Kelvinul este unitatea din SI.</p>", key: "<b>T (K) = t (°C) + 273</b>. Exemplu: 27 °C = 300 K." },
        { t: "sim", sim: "termometru", h: "Termometrul cu două scări", html: "<p>Mută cursorul și citește temperatura pe ambele scări.</p>" },
        { t: "facts", items: [["Anders Celsius", "a pus inițial 0 la fierbere și 100 la topire; scara a fost întoarsă după moartea lui"], ["Mercurul", "nu se mai folosește în termometre pentru că este foarte toxic"], ["0 K", "niciun corp nu poate fi mai rece de atât"]] }
      ],
      quiz: [
        { q: "La ce temperatură fierbe apa pe scara Celsius (la presiune normală)?", o: ["100 °C", "0 °C", "273 °C"], c: 0, e: "Acesta este al doilea punct de reper al scării Celsius." },
        { q: "Cât înseamnă 20 °C în kelvini?", o: ["293 K", "253 K", "20 K"], c: 0, e: "T = 20 + 273 = 293 K." },
        { q: "Cât înseamnă 373 K în grade Celsius?", o: ["100 °C", "273 °C", "373 °C"], c: 0, e: "t = 373 − 273 = 100 °C." },
        { q: "Unitatea de măsură a temperaturii în SI este:", o: ["kelvinul", "gradul Celsius", "joule‑ul"], c: 0, e: "Kelvinul este unitate fundamentală în SI." },
        { q: "Termometrul cu lichid funcționează pentru că lichidul:", o: ["se dilată la încălzire", "își schimbă culoarea", "devine mai greu"], c: 0, e: "Lichidul ocupă mai mult loc și urcă în tub." }
      ]
    },
    {
      id: "u3-l3", unit: 3, n: 3, pages: "88–89", title: "Transmiterea căldurii. Încălzire și răcire",
      intro: "Coada unei linguri de metal se încălzește în ceai, cea de lemn nu. Apa din oală se încălzește toată, deși focul e doar jos. Căldura are mai multe „drumuri”.",
      blocks: [
        { t: "text", h: "Conducția", html: "<p>Căldura trece prin corp, din aproape în aproape. <b>Metalele</b> sunt <b>buni conducători</b> de căldură. Lemnul, plasticul, polistirenul, lâna și aerul sunt <b>izolatori termici</b>.</p>" },
        { t: "sim", sim: "conductie", h: "Linguri în ceai", html: "" },
        { t: "text", h: "Convecția", html: "<p>În lichide și gaze, partea încălzită urcă, iar partea rece coboară. Se formează <b>curenți de convecție</b>. Așa se încălzește apa în oală și aerul în cameră.</p>" },
        { t: "sim", sim: "convectie", h: "Apa din oală", html: "" },
        { t: "text", h: "Radiația", html: "<p>Căldura Soarelui ajunge la noi prin spațiul gol, fără să atingă nimic. Simți și căldura unui foc de tabără de la distanță. Aceasta este <b>radiația termică</b>.</p>", key: "Trei drumuri: <b>conducție</b> (prin solide), <b>convecție</b> (lichide și gaze), <b>radiație</b> (chiar și prin vid)." },
        { t: "facts", items: [["Polistirenul pe case", "izolează pereții: iarna păstrează căldura înăuntru, vara afară"], ["Apa caldă stă deasupra", "dacă pui apă caldă peste apă rece, ele nu se amestecă ușor"]] }
      ],
      quiz: [
        { q: "Care este cel mai bun conducător de căldură?", o: ["cuprul", "lemnul", "plasticul"], c: 0, e: "Metalele conduc bine căldura." },
        { q: "Apa din oală se încălzește în toată masa ei prin:", o: ["convecție", "conducție prin lemn", "reflexie"], c: 0, e: "Apa caldă urcă, cea rece coboară." },
        { q: "Căldura Soarelui ajunge pe Pământ prin:", o: ["radiație", "convecție", "conducție"], c: 0, e: "Între Soare și Pământ e aproape vid; doar radiația trece." },
        { q: "De ce au cratițele mânere din plastic sau lemn?", o: ["sunt izolatoare termice", "sunt mai grele", "sunt mai frumoase"], c: 0, e: "Nu lasă căldura să ajungă la mână." },
        { q: "Polistirenul de pe pereții unei case este:", o: ["izolator termic", "conducător termic", "sursă de căldură"], c: 0, e: "Oprește trecerea căldurii prin perete." }
      ]
    },
    {
      id: "u3-l4", unit: 3, n: 4, pages: "90–91", title: "Dilatarea și contracția",
      intro: "Vara, firele de curent atârnă mai jos decât iarna. Între șinele de tren sunt mici spații goale. Totul are legătură cu <b>dilatarea</b>.",
      blocks: [
        { t: "text", h: "Ce este dilatarea", html: "<p>Aproape toate corpurile, solide, lichide sau gaze, <b>își măresc dimensiunile când se încălzesc</b>. Aceasta este <b>dilatarea termică</b>. Când se răcesc, se micșorează: <b>contracția termică</b>.</p>", key: "Încălzire → dilatare (crește). Răcire → contracție (scade)." },
        { t: "sim", sim: "dilatare", h: "Șinele de tren", html: "<p>Schimbă temperatura și privește rostul dintre șine.</p>" },
        { t: "text", h: "Unde ne ajută și unde ne încurcă", html: "<p>Podurile au <b>rosturi de dilatare</b>, șinele au spații între ele, firele electrice se montează puțin lăsate. Fără ele, vara s‑ar îndoi șinele (manualul arată o astfel de linie deformată). Termometrul și borcanul cu capac strâns pus sub apă caldă folosesc dilatarea.</p>" },
        { t: "facts", items: [["Turnul Eiffel", "vara e cu câțiva centimetri mai înalt decât iarna"], ["Pirometrul", "pyr = foc, metron = măsură: aparat pentru temperaturi foarte mari"]] }
      ],
      quiz: [
        { q: "Ce se întâmplă cu o șină de fier când se încălzește?", o: ["se lungește", "se scurtează", "rămâne la fel"], c: 0, e: "Fierul se dilată la încălzire." },
        { q: "De ce se lasă spații între șinele de cale ferată?", o: ["ca să aibă loc să se dilate vara", "ca să fie mai ieftin", "pentru zgomot"], c: 0, e: "Fără rost, șinele s‑ar deforma." },
        { q: "Micșorarea dimensiunilor unui corp prin răcire se numește:", o: ["contracție", "dilatare", "topire"], c: 0, e: "Contracția termică este opusul dilatării." },
        { q: "Firele electrice dintre stâlpi atârnă mai mult:", o: ["vara", "iarna", "la fel tot anul"], c: 0, e: "Vara sunt mai lungi, deci se lasă mai mult." },
        { q: "Un capac de borcan înțepenit se desface mai ușor dacă îl ții sub apă:", o: ["caldă", "rece", "cu gheață"], c: 0, e: "Metalul capacului se dilată mai mult decât sticla." }
      ]
    },
    {
      id: "u3-l5", unit: 3, n: 5, pages: "92–95", title: "Transformări de stare de agregare",
      intro: "Un cub de gheață lăsat pe masă devine apă. Apa din fiertor devine abur. Aburul de pe oglinda din baie devine picături. Substanța e aceeași, doar <b>starea</b> se schimbă.",
      blocks: [
        { t: "text", h: "Topirea și solidificarea", html: "<p><b>Topirea</b>: solid → lichid (gheața se topește la 0 °C). <b>Solidificarea</b>: lichid → solid (apa îngheață).</p>" },
        { t: "text", h: "Vaporizarea și condensarea", html: "<p><b>Vaporizarea</b>: lichid → gaz. Poate fi lentă, la suprafață (<b>evaporare</b>, rufele se usucă), sau în toată masa lichidului (<b>fierbere</b>, la 100 °C pentru apă). <b>Condensarea</b>: gaz → lichid (aburul pe geam).</p>", key: "În timpul topirii și al fierberii, temperatura <b>rămâne constantă</b>, chiar dacă încălzim în continuare." },
        { t: "sim", sim: "curba", h: "Graficul încălzirii gheții", html: "<p>Pune vasul pe foc și privește cele două „paliere” orizontale.</p>" },
        { t: "text", h: "Atenție la experimente", html: "<p>Apa care fierbe și aburul ard pielea. Fă experimentele doar cu un adult și nu folosi singur surse de foc.</p>" },
        { t: "facts", items: [["Plasma", "a patra stare de agregare: flacăra, fulgerul, stelele"], ["Roua", "vaporii din aer condensează noaptea pe iarba rece"]] }
      ],
      quiz: [
        { q: "Gheața care devine apă este un exemplu de:", o: ["topire", "solidificare", "condensare"], c: 0, e: "Solid → lichid înseamnă topire." },
        { q: "Aburul care formează picături pe oglindă este:", o: ["condensare", "evaporare", "topire"], c: 0, e: "Gaz → lichid înseamnă condensare." },
        { q: "În timp ce apa fierbe la 100 °C și focul arde în continuare, temperatura apei:", o: ["rămâne 100 °C", "crește mereu", "scade"], c: 0, e: "Căldura primită transformă apa în vapori, nu o încălzește mai tare." },
        { q: "Rufele ude se usucă pe sârmă prin:", o: ["evaporare", "fierbere", "solidificare"], c: 0, e: "Apa trece încet în vapori, la suprafață." },
        { q: "Apa din tava de cuburi pusă în congelator suferă o:", o: ["solidificare", "topire", "vaporizare"], c: 0, e: "Lichid → solid." }
      ]
    },
    {
      id: "u4-l1", unit: 4, n: 1, pages: "102–103", title: "Magneți. Poli magnetici. Interacțiuni",
      intro: "Magnetul de pe frigider ține o foaie, atrage agrafele, dar nu și o lingură de lemn. Ce poate face un magnet?",
      blocks: [
        { t: "text", h: "Ce atrage un magnet", html: "<p>Magnetul atrage corpurile din <b>fier</b>, <b>nichel</b>, <b>cobalt</b> și unele aliaje (oțelul). Nu atrage lemnul, plasticul, sticla, hârtia, aluminiul sau cuprul.</p>" },
        { t: "text", h: "Polii magnetici", html: "<p>Orice magnet are doi poli: <b>Nord (N)</b> și <b>Sud (S)</b>. Polii de <b>același fel se resping</b>, polii <b>diferiți se atrag</b>. Dacă tai un magnet, obții doi magneți, fiecare cu N și S.</p>", key: "N–S se atrag. N–N și S–S se resping." },
        { t: "sim", sim: "magneti", h: "Joacă‑te cu doi magneți", html: "" },
        { t: "facts", items: [["Magnet permanent", "își păstrează mereu proprietățile (cel de pe frigider)"], ["Magnet temporar", "un cui atins de magnet atrage și el agrafe, dar doar o vreme"]] }
      ],
      quiz: [
        { q: "Ce se întâmplă când apropii polul N al unui magnet de polul N al altuia?", o: ["se resping", "se atrag", "nimic"], c: 0, e: "Polii de același fel se resping." },
        { q: "Care obiect este atras de magnet?", o: ["un cui de fier", "o riglă de plastic", "o monedă de aluminiu"], c: 0, e: "Fierul este atras de magnet." },
        { q: "Tai un magnet în două. Ce obții?", o: ["doi magneți, fiecare cu N și S", "un pol N și un pol S separați", "două bucăți nemagnetice"], c: 0, e: "Polii nu se pot separa." },
        { q: "Câți poli are un magnet?", o: ["doi", "unul", "trei"], c: 0, e: "Nord și Sud." },
        { q: "Un cui atins de magnet atrage o vreme agrafe. Cuiul este un magnet:", o: ["temporar", "permanent", "electric"], c: 0, e: "Își pierde după un timp proprietățile magnetice." }
      ]
    },
    {
      id: "u4-l2", unit: 4, n: 2, pages: "104–105", title: "Magnetismul terestru. Busola",
      intro: "Marinarii și drumeții se orientează cu un ac mic care arată mereu spre Nord: <b>busola</b>. Cine îl întoarce? Pământul însuși, care este un magnet uriaș.",
      blocks: [
        { t: "text", h: "Câmpul magnetic", html: "<p>În jurul unui magnet există o zonă în care el acționează: <b>câmpul magnetic</b>. Pilitura de fier presărată lângă magnet se așază pe niște linii: <b>liniile de câmp</b>.</p>" },
        { t: "text", h: "Pământul, un magnet uriaș", html: "<p>Busola are un <b>ac magnetic</b>. Polul lui Nord arată spre Nordul geografic. Acolo, lângă Polul Nord geografic, se află de fapt <b>polul Sud magnetic</b> al Pământului, care atrage polul N al acului.</p>", key: "Acul busolei se orientează după câmpul magnetic al Pământului. Un magnet apropiat îl abate." },
        { t: "sim", sim: "busola", h: "Busola și magnetul", html: "<p>Pune magnetul lângă busolă și mută‑l. Apoi ia‑l.</p>" },
        { t: "facts", items: [["Păsările migratoare", "simt câmpul magnetic al Pământului și se orientează după el"], ["Țestoasele marine", "găsesc plaja unde își depun ouăle folosind câmpul magnetic"], ["RMN", "aparatul de la spital folosește un câmp magnetic foarte puternic"]] }
      ],
      quiz: [
        { q: "Polul Nord al acului busolei arată spre:", o: ["Nordul geografic", "Sudul geografic", "Est"], c: 0, e: "Așa ne orientăm cu busola." },
        { q: "Lângă Polul Nord geografic se află polul magnetic:", o: ["Sud", "Nord", "nu există pol"], c: 0, e: "Polul S magnetic atrage polul N al acului." },
        { q: "Apropii un magnet de busolă. Acul:", o: ["se abate spre magnet", "rămâne nemișcat", "se rupe"], c: 0, e: "Magnetul apropiat e mai puternic decât câmpul Pământului." },
        { q: "Pilitura de fier lângă un magnet arată:", o: ["liniile de câmp magnetic", "sarcinile electrice", "temperatura"], c: 0, e: "Se așază pe liniile câmpului magnetic." },
        { q: "Ce animal folosește câmpul magnetic al Pământului ca să se orienteze?", o: ["porumbelul", "pisica de casă", "melcul"], c: 0, e: "Păsările migratoare au o adevărată busolă biologică." }
      ]
    },
    {
      id: "u4-l3", unit: 4, n: 3, pages: "106–107", title: "Structura atomică a substanței",
      intro: "Totul în jurul nostru e făcut din bucățele extrem de mici, numite <b>atomi</b>. Un fir de păr are grosimea a sute de mii de atomi puși unul lângă altul.",
      blocks: [
        { t: "text", h: "Din ce e făcut atomul", html: "<p>Atomul are în centru un <b>nucleu</b>, cu <b>protoni</b> (sarcină pozitivă, +) și <b>neutroni</b> (fără sarcină). În jurul nucleului se mișcă <b>electronii</b> (sarcină negativă, −).</p>", key: "Într‑un atom sunt tot atâția protoni (+) câți electroni (−), deci atomul este <b>neutru</b>." },
        { t: "sim", sim: "atom", h: "Construiește atomi", html: "<p>Alege un atom și numără sarcinile.</p>" },
        { t: "text", h: "De ce contează", html: "<p>Electronii se pot muta de pe un corp pe altul. Când un corp primește electroni în plus, devine negativ. Când pierde electroni, devine pozitiv. Asta vom vedea la electrizare.</p>" }
      ],
      quiz: [
        { q: "Ce sarcină are electronul?", o: ["negativă", "pozitivă", "nu are sarcină"], c: 0, e: "Electronul este negativ." },
        { q: "Protonii se află:", o: ["în nucleu", "în jurul nucleului", "în afara atomului"], c: 0, e: "Protonii și neutronii formează nucleul." },
        { q: "Un atom are 6 protoni. Câți electroni are, dacă e neutru?", o: ["6", "12", "3"], c: 0, e: "Atomul neutru are tot atâția electroni câți protoni." },
        { q: "Neutronul are sarcina:", o: ["zero", "pozitivă", "negativă"], c: 0, e: "Neutronul este neutru electric." },
        { q: "Un corp care a primit electroni în plus devine:", o: ["negativ", "pozitiv", "neutru"], c: 0, e: "Are exces de sarcină negativă." }
      ]
    },
    {
      id: "u4-l4", unit: 4, n: 4, pages: "108–109", title: "Electrizarea. Sarcina electrică",
      intro: "Freci un balon de păr și el se lipește de perete. Părul se ridică după pieptene. Corpurile s‑au <b>electrizat</b>.",
      blocks: [
        { t: "text", h: "Electrizarea prin frecare", html: "<p>Când freci două corpuri, <b>electroni</b> trec de pe unul pe celălalt. Corpul care primește electroni devine <b>negativ</b>, cel care pierde electroni devine <b>pozitiv</b>.</p>", key: "Sarcinile de același fel se resping, sarcinile diferite se atrag." },
        { t: "text", h: "Electroscopul", html: "<p><b>Electroscopul</b> arată dacă un corp e electrizat: atingi discul cu corpul, iar cele două foițe primesc sarcini de același fel și se depărtează. Dacă atingi discul cu mâna, sarcinile pleacă și foițele cad la loc.</p>" },
        { t: "sim", sim: "electrizare", h: "Bagheta și electroscopul", html: "<p>Freacă bagheta, atinge electroscopul, apoi descarcă‑l cu mâna.</p>" },
        { t: "text", h: "Alte feluri", html: "<p>Un corp se electrizează și prin <b>contact</b> cu un corp electrizat, sau doar prin apropiere, prin <b>influență</b>: electronii lui se adună într‑o parte.</p>" },
        { t: "facts", items: [["Dragomir Hurmuzescu", "fizician român care a inventat în 1894 un electroscop foarte sensibil"], ["Pulover pe întuneric", "când îl scoți, auzi pocnete mici: sunt descărcări electrice"]] }
      ],
      quiz: [
        { q: "Prin frecare, de pe un corp pe altul trec:", o: ["electroni", "protoni", "neutroni"], c: 0, e: "Doar electronii se mută ușor." },
        { q: "Două corpuri încărcate negativ:", o: ["se resping", "se atrag", "nu interacționează"], c: 0, e: "Sarcinile de același fel se resping." },
        { q: "Foițele electroscopului se depărtează pentru că:", o: ["au sarcini de același fel", "sunt prea grele", "sunt magnetice"], c: 0, e: "Sarcinile de același fel se resping." },
        { q: "Un corp care a pierdut electroni este încărcat:", o: ["pozitiv", "negativ", "neutru"], c: 0, e: "Are mai mulți protoni decât electroni." },
        { q: "Balonul frecat se lipește de perete. Este un exemplu de:", o: ["electrizare", "magnetism", "dilatare"], c: 0, e: "Balonul s‑a încărcat electric prin frecare." }
      ]
    },
    {
      id: "u4-l5", unit: 4, n: 5, pages: "110–111", title: "Fulgerul. Curentul electric",
      intro: "În timpul furtunii, norii se încarcă cu sarcini electrice uriașe. Când sunt prea multe, ele „sar” printr‑o scânteie gigantică: <b>fulgerul</b>.",
      blocks: [
        { t: "text", h: "Fulger și trăsnet", html: "<p><b>Fulgerul</b> este o descărcare electrică între doi nori sau în același nor. <b>Trăsnetul</b> este descărcarea dintre nor și pământ. <b>Paratrăsnetul</b> este o tijă metalică ascuțită, legată la pământ, care conduce trăsnetul în pământ și protejează clădirea.</p>" },
        { t: "sim", sim: "fulger", h: "Furtuna", html: "" },
        { t: "text", h: "Curentul electric", html: "<p>Când sarcinile electrice se mișcă ordonat, apare <b>curentul electric</b>. În fulger el durează o fracțiune de secundă; în casă, prin fire, curge continuu cât timp aparatul e pornit.</p>", key: "Curentul electric = mișcarea ordonată a sarcinilor electrice." },
        { t: "text", h: "Reguli în furtună", html: "<p>Nu te adăposti sub copaci înalți. În câmp deschis, ghemuiește‑te jos. Stai departe de apă și de obiecte metalice înalte.</p>" },
        { t: "facts", items: [["Benjamin Franklin", "a legat fulgerul de electricitate și a construit primul paratrăsnet, în secolul XVIII"], ["Avioanele", "au tije ascuțite pe aripi care descarcă sarcinile adunate din frecarea cu aerul"]] }
      ],
      quiz: [
        { q: "Trăsnetul este o descărcare electrică între:", o: ["nor și pământ", "doi nori", "două case"], c: 0, e: "Descărcarea dintre doi nori se numește fulger." },
        { q: "Paratrăsnetul protejează clădirea pentru că:", o: ["conduce trăsnetul în pământ", "respinge norii", "oprește ploaia"], c: 0, e: "Curentul trece prin tija metalică în pământ." },
        { q: "Curentul electric este:", o: ["mișcarea ordonată a sarcinilor electrice", "un magnet", "lumina becului"], c: 0, e: "Sarcinile se deplasează într‑o anumită direcție." },
        { q: "În timpul unei furtuni, pe câmp, e periculos să stai:", o: ["sub un copac înalt", "ghemuit jos", "într‑o mașină închisă"], c: 0, e: "Copacii înalți atrag trăsnetul." },
        { q: "Cine a inventat paratrăsnetul?", o: ["Benjamin Franklin", "Isaac Newton", "Anders Celsius"], c: 0, e: "Franklin l‑a montat întâi pe casa lui din Philadelphia." }
      ]
    },
    {
      id: "u4-l6", unit: 4, n: 6, pages: "112–113", title: "Generatoare, consumatori, circuite electrice",
      intro: "Lanterna are o baterie, un bec, fire și un buton. Împreună formează un <b>circuit electric</b>.",
      blocks: [
        { t: "text", h: "Elementele circuitului", html: "<p><b>Generatorul</b> (baterie, acumulator, panou solar, generator eolian) pune în mișcare sarcinile. <b>Consumatorul</b> (bec, aparat electrocasnic, motor) funcționează cu curent. <b>Firele</b> leagă totul. <b>Întrerupătorul</b> deschide sau închide circuitul.</p>", key: "Becul luminează doar dacă circuitul este <b>închis</b>: un drum complet de la un capăt al bateriei la celălalt." },
        { t: "sim", sim: "circuit", h: "Aprinde becul", html: "" },
        { t: "facts", items: [["Pila Karpen", "inventată de românul Nicolae Vasilescu‑Karpen, se află la Muzeul Tehnic din București"], ["Panoul solar", "transformă lumina Soarelui direct în curent electric"]] }
      ],
      quiz: [
        { q: "Care este generator?", o: ["bateria", "becul", "frigiderul"], c: 0, e: "Bateria produce curentul în circuit." },
        { q: "Care este consumator?", o: ["becul", "bateria", "panoul solar"], c: 0, e: "Becul funcționează datorită curentului." },
        { q: "Becul luminează când circuitul este:", o: ["închis", "deschis", "fără baterie"], c: 0, e: "Curentul are nevoie de un drum complet." },
        { q: "Rolul întrerupătorului este să:", o: ["deschidă sau să închidă circuitul", "producă curent", "facă lumină"], c: 0, e: "Pornește și oprește curentul." },
        { q: "Un generator eolian folosește energia:", o: ["vântului", "Soarelui", "apei din râu"], c: 0, e: "Eolian vine de la Eol, zeul vântului." }
      ]
    },
    {
      id: "u4-l7", unit: 4, n: 7, pages: "114–115", title: "Conductoare și izolatoare electrice",
      intro: "Firul de la încărcător are în interior cupru și la exterior plastic. De ce două materiale diferite?",
      blocks: [
        { t: "text", h: "Conductoare și izolatoare", html: "<p><b>Conductoarele</b> lasă curentul electric să treacă: argintul, cuprul, aurul, aluminiul, fierul, grafitul, apa cu sare. <b>Izolatoarele</b> nu lasă curentul să treacă: plasticul, cauciucul, sticla, ceramica, lemnul uscat, aerul.</p>", key: "Firul: cupru în interior (conduce), plastic în exterior (ne protejează)." },
        { t: "sim", sim: "conductoare", h: "Testează obiectele", html: "<p>Pune pe rând fiecare obiect în golul din circuit.</p>" },
        { t: "facts", items: [["Argintul", "cel mai bun conductor; nu se folosește la fire pentru că e scump"], ["Corpul omenesc", "conduce curentul: de aceea nu atingem prizele și firele dezizolate"]] }
      ],
      quiz: [
        { q: "Care material este conductor?", o: ["cuprul", "cauciucul", "sticla"], c: 0, e: "Metalele conduc curentul electric." },
        { q: "De ce sunt firele electrice învelite în plastic?", o: ["plasticul este izolator", "plasticul conduce mai bine", "ca să fie colorate"], c: 0, e: "Plasticul ne protejează de curent." },
        { q: "Pui o riglă de plastic în circuit. Becul:", o: ["nu se aprinde", "se aprinde", "se arde"], c: 0, e: "Plasticul este izolator." },
        { q: "Ce material folosesc electricienii pe mânerele sculelor?", o: ["cauciuc sau plastic", "cupru", "aluminiu"], c: 0, e: "Izolatoarele îi protejează." },
        { q: "Care dintre acestea este izolator?", o: ["aerul", "aluminiul", "fierul"], c: 0, e: "Aerul uscat nu conduce curentul în condiții obișnuite." }
      ]
    },
    {
      id: "u4-l8", unit: 4, n: 8, pages: "116–117", title: "Circuitul electric simplu. Simboluri",
      intro: "Electricienii nu desenează becuri și baterii adevărate. Folosesc <b>simboluri</b> simple, pe care le înțelege oricine, în orice țară.",
      blocks: [
        { t: "text", h: "Schema electrică", html: "<p>Un <b>circuit simplu</b> are: o sursă (baterie), un consumator (bec), un întrerupător și fire. Desenul lui cu simboluri se numește <b>schemă electrică</b>. Firele se desenează cu linii drepte.</p>", key: "Bateria: o linie lungă (+) și una scurtă și groasă (−). Becul: un cerc cu un X." },
        { t: "sim", sim: "simboluri", h: "Recunoaște simbolul", html: "<p>Alege numele corect. Joacă de mai multe ori.</p>" },
        { t: "text", h: "Siguranța fuzibilă", html: "<p>Protejează circuitul: dacă trece un curent prea mare, firul ei subțire se topește și întrerupe circuitul. În tabloul electric al casei sunt siguranțe de 10 A, 16 A sau 20 A.</p>" }
      ],
      quiz: [
        { q: "Cum se desenează becul într‑o schemă?", o: ["un cerc cu un X", "un dreptunghi", "o linie"], c: 0, e: "Este simbolul standard al becului." },
        { q: "La simbolul bateriei, linia lungă reprezintă polul:", o: ["pozitiv (+)", "negativ (−)", "nu contează"], c: 0, e: "Linia lungă = +, linia scurtă = −." },
        { q: "Ce rol are siguranța fuzibilă?", o: ["întrerupe circuitul la curent prea mare", "aprinde becul", "produce curent"], c: 0, e: "Protejează aparatele și instalația." },
        { q: "Un circuit simplu conține:", o: ["sursă, consumator, întrerupător și fire", "doar un bec", "doar o baterie"], c: 0, e: "Toate elementele formează un drum închis." },
        { q: "Desenul unui circuit cu simboluri se numește:", o: ["schemă electrică", "hartă", "grafic"], c: 0, e: "Schema arată cum sunt legate elementele." }
      ]
    },
    {
      id: "u4-l9", unit: 4, n: 9, pages: "118–121", title: "Gruparea becurilor în serie și în paralel",
      intro: "În instalațiile vechi de brad, dacă se ardea un bec, se stingea toată instalația. Acasă, când se arde becul din bucătărie, cel din sufragerie merge în continuare. De ce?",
      blocks: [
        { t: "text", h: "În serie", html: "<p>Becurile sunt legate <b>unul după altul</b>, pe un singur drum. Luminează la fel, dar mai slab cu cât sunt mai multe. Dacă unul se arde, <b>se sting toate</b>.</p>" },
        { t: "text", h: "În paralel", html: "<p>Fiecare bec are <b>drumul lui</b> spre baterie. Fiecare luminează la fel de tare, oricâte ar fi. Dacă unul se arde, <b>celelalte merg</b> în continuare.</p>", key: "Serie: un singur drum. Paralel: drumuri separate. Casa noastră are prizele și becurile în paralel." },
        { t: "sim", sim: "serieparalel", h: "Compară cele două legări", html: "<p>Schimbă numărul de becuri, apoi „arde” un bec.</p>" },
        { t: "text", h: "Reguli de siguranță", html: "<p>Nu atinge părți aflate sub tensiune, nu desface aparate băgate în priză, nu folosi aparate cu fire stricate și nu improviza instalații.</p>" }
      ],
      quiz: [
        { q: "Trei becuri în serie: unul se arde. Ce se întâmplă cu celelalte?", o: ["se sting", "luminează mai tare", "luminează la fel"], c: 0, e: "Circuitul are un singur drum, care s‑a întrerupt." },
        { q: "Becurile din casă sunt legate:", o: ["în paralel", "în serie", "nu sunt legate"], c: 0, e: "Fiecare funcționează independent." },
        { q: "Adaugi becuri în serie. Lumina fiecărui bec:", o: ["scade", "crește", "rămâne la fel"], c: 0, e: "Curentul scade când crește numărul de becuri în serie." },
        { q: "Adaugi becuri în paralel. Lumina fiecărui bec:", o: ["rămâne la fel", "scade", "crește"], c: 0, e: "Fiecare are drumul lui la baterie." },
        { q: "Într‑o legare în paralel, un bec ars:", o: ["nu le afectează pe celelalte", "le stinge pe toate", "le face să clipească"], c: 0, e: "Celelalte drumuri rămân închise." }
      ]
    },
    {
      id: "u5-l1", unit: 5, n: 1, pages: "126–129", title: "Propagarea rectilinie a luminii. Viteza luminii",
      intro: "Într‑o cameră întunecată cu praf, raza de soare care intră pe geam se vede ca o linie dreaptă. Lumina merge <b>drept</b>.",
      blocks: [
        { t: "text", h: "Surse de lumină și corpuri luminate", html: "<p><b>Sursele de lumină</b> produc lumină: naturale (Soarele, stelele, licuricii, fulgerul) sau artificiale (becul, lanterna, LED‑ul). Luna nu e sursă: ea doar <b>reflectă</b> lumina Soarelui. Vedem un corp când lumina de la el ajunge în ochii noștri.</p>" },
        { t: "text", h: "Transparent, translucid, opac", html: "<p><b>Transparente</b>: lasă lumina să treacă (geamul, apa curată). <b>Translucide</b>: lasă să treacă doar o parte (hârtia de calc, sticla mată). <b>Opace</b>: nu lasă lumina să treacă (lemnul, metalul, corpul tău).</p>" },
        { t: "text", h: "Lumina merge în linie dreaptă", html: "<p>Într‑un mediu omogen lumina se propagă <b>rectiliniu</b>. Un fascicul foarte îngust îl desenăm ca o <b>rază de lumină</b>: o linie cu o săgeată.</p>", key: "Lumina se propagă în linie dreaptă, cu aproape <b>300 000 km/s</b> în aer și vid." },
        { t: "sim", sim: "gauri", h: "Experimentul cu trei cartoane", html: "<p>Mută cartonul din mijloc până când lumina ajunge la ochi.</p>" },
        { t: "sim", sim: "vitezalumina", h: "Cât de repede vine lumina?", html: "" },
        { t: "facts", items: [["Laser", "nu îndrepta niciodată un laser spre ochii cuiva!"], ["Ole Rømer", "a arătat în 1676, privind un satelit al lui Jupiter, că lumina are o viteză finită"], ["8 minute", "atât ne „întârzie” lumina Soarelui"]] }
      ],
      quiz: [
        { q: "Care este sursă de lumină?", o: ["Soarele", "Luna", "oglinda"], c: 0, e: "Luna și oglinda doar reflectă lumina." },
        { q: "Un geam curat este un corp:", o: ["transparent", "opac", "translucid"], c: 0, e: "Lasă lumina să treacă aproape toată." },
        { q: "Hârtia de calc este:", o: ["translucidă", "transparentă", "opacă"], c: 0, e: "Lasă să treacă doar o parte din lumină." },
        { q: "Viteza luminii în aer este aproximativ:", o: ["300 000 km/s", "300 km/h", "340 m/s"], c: 0, e: "340 m/s este viteza sunetului." },
        { q: "Prin trei găuri aliniate vezi lumina lanternei. Asta arată că lumina:", o: ["se propagă în linie dreaptă", "ocolește obstacolele", "e foarte caldă"], c: 0, e: "Dacă muți un carton, lumina e oprită." }
      ]
    },
    {
      id: "u5-l2", unit: 5, n: 2, pages: "130–131", title: "Umbra",
      intro: "Faci cu mâinile umbre de animale pe perete. Cum se formează umbra și de ce o poți face mai mare sau mai mică?",
      blocks: [
        { t: "text", h: "Cum apare umbra", html: "<p>Un corp <b>opac</b> oprește lumina. În spatele lui rămâne o zonă în care lumina nu ajunge: <b>umbra</b>. Pentru că lumina merge în linie dreaptă, umbra are forma corpului.</p>", key: "Cu cât corpul e mai aproape de sursă, cu atât umbra e mai mare." },
        { t: "sim", sim: "umbra", h: "Mingea și becul", html: "<p>Apropie și depărtează mingea de bec.</p>" },
        { t: "text", h: "Umbra și penumbra", html: "<p>O sursă foarte mică dă o umbră cu margini clare. O sursă mare (o lampă lată, Soarele) dă în jurul umbrei o zonă doar puțin întunecată: <b>penumbra</b>.</p>" },
        { t: "facts", items: [["Umbra ta pe zi", "dimineața și seara e lungă, la amiază e scurtă, pentru că Soarele e sus"], ["Ceasul solar", "arată ora după umbra unui băț"]] }
      ],
      quiz: [
        { q: "Umbra se formează în spatele unui corp:", o: ["opac", "transparent", "luminos"], c: 0, e: "Corpul opac oprește lumina." },
        { q: "Apropii mâna de lanternă. Umbra de pe perete:", o: ["se mărește", "se micșorează", "dispare"], c: 0, e: "Razele de la sursă se depărtează mai mult după mână." },
        { q: "Umbra are forma corpului pentru că lumina:", o: ["se propagă în linie dreaptă", "este colorată", "este caldă"], c: 0, e: "Razele trec pe lângă marginile corpului." },
        { q: "Când este umbra ta cea mai scurtă într‑o zi senină?", o: ["la amiază", "dimineața", "seara"], c: 0, e: "Soarele e cel mai sus pe cer." },
        { q: "Zona doar puțin întunecată din jurul umbrei se numește:", o: ["penumbră", "reflexie", "eclipsă"], c: 0, e: "Apare la sursele de lumină mari." }
      ]
    },
    {
      id: "u5-l3", unit: 5, n: 3, pages: "132–133", title: "Eclipsele",
      intro: "Ziua se face brusc noapte, păsările tac. Pe 11 august 1999, în România s‑a văzut o eclipsă totală de Soare. Cum e posibil?",
      blocks: [
        { t: "text", h: "Eclipsa de Soare", html: "<p>Luna trece <b>între Soare și Pământ</b>. Umbra Lunii cade pe o mică parte a Pământului. Acolo Soarele e acoperit.</p>" },
        { t: "text", h: "Eclipsa de Lună", html: "<p>Pământul trece <b>între Soare și Lună</b>. Luna intră în umbra Pământului și se întunecă, adesea roșiatică. Se vede de oriunde e noapte pe Pământ.</p>", key: "Eclipsele arată că lumina merge drept și formează umbre." },
        { t: "sim", sim: "eclipsa", h: "Soarele, Pământul și Luna", html: "<p>Desenul nu respectă mărimile și distanțele reale.</p>" },
        { t: "text", h: "Atenție la ochi!", html: "<p>Nu privi niciodată Soarele direct, nici în timpul eclipsei. Se folosesc doar filtre solare speciale. Ochelarii de soare <b>nu</b> protejează.</p>" },
        { t: "facts", items: [["1961 și 1999", "ultimele eclipse totale de Soare văzute din România; în 1999 maximul a fost la Râmnicu Vâlcea"], ["3 septembrie 2081", "următoarea eclipsă totală de Soare vizibilă din România"], ["27,3 zile", "atât îi trebuie Lunii să facă o tură în jurul Pământului"]] }
      ],
      quiz: [
        { q: "La eclipsa de Soare, între Soare și Pământ se află:", o: ["Luna", "Marte", "nimic"], c: 0, e: "Luna acoperă Soarele." },
        { q: "La eclipsa de Lună, Luna intră în umbra:", o: ["Pământului", "Soarelui", "lui Jupiter"], c: 0, e: "Pământul e între Soare și Lună." },
        { q: "Cum poți privi în siguranță o eclipsă de Soare?", o: ["cu un filtru solar special", "cu ochelari de soare", "direct, pentru scurt timp"], c: 0, e: "Altfel ochiul poate fi grav rănit." },
        { q: "Ce eclipsă se poate vedea de oriunde e noapte pe Pământ?", o: ["eclipsa de Lună", "eclipsa de Soare", "niciuna"], c: 0, e: "Luna întunecată e vizibilă pe toată partea de noapte." },
        { q: "În ce an s‑a văzut ultima eclipsă totală de Soare din România?", o: ["1999", "2015", "1961"], c: 0, e: "11 august 1999 (înainte, în 1961)." }
      ]
    },
    {
      id: "u5-l4", unit: 5, n: 4, pages: "134–137", title: "Reflexia și refracția luminii",
      intro: "Te vezi în oglindă. Un creion pus în pahar cu apă pare frânt. Ambele sunt jocuri ale luminii când ajunge la o suprafață.",
      blocks: [
        { t: "text", h: "Reflexia", html: "<p>Lumina care cade pe o oglindă <b>se întoarce</b> în același mediu. Unghiul cu care vine (față de <b>normală</b>, linia perpendiculară pe oglindă) este egal cu unghiul cu care pleacă.</p>", key: "Reflexie: <b>unghiul de reflexie = unghiul de incidență</b>." },
        { t: "text", h: "Refracția", html: "<p>Când lumina trece dintr‑un mediu transparent în altul (din aer în apă), își <b>schimbă direcția</b>. Din aer în apă raza se <b>apropie de normală</b>; din apă în aer se depărtează. De aceea fundul apei pare mai aproape decât este.</p>" },
        { t: "sim", sim: "reflexie", h: "Raza pe oglindă și pe apă", html: "<p>Schimbă unghiul și alege suprafața.</p>" },
        { t: "facts", items: [["Fibra optică", "lumina se reflectă în interiorul firului de sticlă (reflexie totală) și transmite internetul"], ["Peștele din râu", "pare mai sus decât e: pescarii știu asta"]] }
      ],
      quiz: [
        { q: "Raza cade pe oglindă sub 30° față de normală. Se reflectă sub:", o: ["30°", "60°", "90°"], c: 0, e: "Unghiul de reflexie e egal cu cel de incidență." },
        { q: "Creionul din pahar pare frânt din cauza:", o: ["refracției", "reflexiei", "umbrei"], c: 0, e: "Lumina își schimbă direcția la trecerea din apă în aer." },
        { q: "Din aer în apă, raza refractată:", o: ["se apropie de normală", "se depărtează de normală", "nu se schimbă"], c: 0, e: "Apa este mai densă optic decât aerul." },
        { q: "Copacii se văd oglindiți într‑un lac datorită:", o: ["reflexiei", "refracției", "dilatării"], c: 0, e: "Suprafața apei liniștite reflectă lumina ca o oglindă." },
        { q: "Normala este:", o: ["linia perpendiculară pe suprafață în punctul de incidență", "raza reflectată", "oglinda"], c: 0, e: "Față de ea măsurăm unghiurile." }
      ]
    }

  ]
};
