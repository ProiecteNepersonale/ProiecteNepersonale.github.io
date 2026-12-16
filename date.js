// ============================================================
// CONFIGURARE PERSONALĂ - PENTRU CRISS
// ============================================================

// 1. Numărul tău de WhatsApp (format internațional, FĂRĂ "+" și FĂRĂ spații)
const NUMAR_WHATSAPP = "40770344262";

// 2. Data de început pentru cronometru (15.06.2022, ora 00:00)
const DATA_INCEPUT = "2022-06-15T00:00:00";

// 3. Versiunea colecției (schimbă din 1 în 2 doar dacă vrei să îi resetezi forțat progresul de la distanță)
const VERSIUNE_COLECTIE = 1;

// 4. Orele magice (ora oglindă) care declanșează bannerul special și secretul #3
const ORE_MAGICE = ["11:11", "15:06", "22:22"];

// ============================================================
// 5. SECRETE ASCUNSE / EASTER EGGS (poți personaliza mesajele)
// ============================================================
const SECRETE_ASCUNSE = [
  {
    id: "secret_salut_7",
    icon: "💓",
    titlu: "Secretul #1: Supradoză de iubire",
    mesaj: "Ai găsit secretul #1! Primești un pupic extra data viitoare ♥",
    mesajWhatsApp: "Bună! Am descoperit Secretul #1 (Supradoza de iubire) și îmi revendic pupicul extra ♥"
  },
  {
    id: "secret_footer_dublu",
    icon: "📜",
    titlu: "Secretul #2: Certificat de autenticitate",
    mesaj: "Cod scris cu drag special pentru tine, Criss — versiunea 2.0 ♥",
    mesajWhatsApp: "Bună! Am găsit secretul ascuns din subsolul paginii tale ♥"
  },
  {
    id: "secret_ora_magica",
    icon: "🕰️",
    titlu: "Secretul #3: Ora noastră magică",
    mesaj: "Ai prins o oră oglindă pe site! Se spune că dorințele puse acum se îndeplinesc ✨",
    mesajWhatsApp: "Bună! Am prins ora magică pe site-ul nostru ✨"
  },
  {
    id: "secret_ziua_15",
    icon: "🥂",
    titlu: "Secretul #4: Ziua noastră (15)",
    mesaj: "Ai intrat chiar pe data de 15 a lunii — ziua în care povestea noastră a început ♥",
    mesajWhatsApp: "La mulți ani nouă pentru încă o lună împreună! 🥂♥"
  }
];

// ============================================================
// 6. POZELE VOASTRE (poți adăuga ORICÂTE poze vrei în folderul "poze/")
// ============================================================
const POZE = [
  {
    src: "poze/poza1.jpeg",
    data: "28 Noiembrie 2026",
    descriere: "Cel mai frumos zâmbet"
  },
  {
    src: "poze/poza2.jpeg",
    data: "Noiembrie 2026",
    descriere: "Cel mai dulce sărut!"
  },
  {
    src: "poze/poza3.jpeg",
    data: "",
    descriere: "Cei mai frumoși împreună."
  },
  {
    src: "poze/poza4.jpeg",
    data: "15 Iunie 2023",
    descriere: ""
  },
  {
    src: "poze/poza5.jpeg",
    data: "Mai 2022",
    descriere: "Prima poză de aproape cuplu."
  },
  {
    src: "poze/poza6.jpeg",
    data: "Mai 2022",
    descriere: "Prima poză de aproape cuplu."
  },
  {
    src: "poze/poza7.jpeg",
    data: "",
    descriere: "Atenția mea e doar la tine!"
  },
  {
    src: "poze/poza8.jpeg",
    data: "",
    descriere: "Rățușcaaa.."
  },
  {
    src: "poze/poza9.jpeg",
    data: "August 2023",
    descriere: "Ieșirile vechi pe autobuz..."
  },
  {
    src: "poze/poza10.jpeg",
    data: "Septembrie 2023",
    descriere: "Ne țineam de mână la liceeeu."
  },
  {
    src: "poze/poza11.jpeg",
    data: "Octombrie 2023",
    descriere: "Frumoșii liceului."
  },
  {
    src: "poze/poza12.jpeg",
    data: "",
    descriere: "Mâna pe care aș ține-o toată viața strâns!"
  },
  {
    src: "poze/poza13.jpeg",
    data: "",
    descriere: "Lidl după liceeu."
  },
  {
    src: "poze/poza14.jpeg",
    data: "",
    descriere: "Tot noi la liceeu."
  },
  {
    src: "poze/poza15.jpeg",
    data: "Toamna 2022",
    descriere: "Prima toamnă împreună."
  },
  {
    src: "poze/poza16.jpeg",
    data: "",
    descriere: "Asta e printre primele poze în care apărem împreună"
  },
  {
    src: "poze/poza17.jpeg",
    data: "Iunie 2024",
    descriere: "2 ani împreună."
  },
  {
    src: "poze/poza18.jpeg",
    data: "Mai 2024 (Cred)",
    descriere: "Tu ești rozul din viața mea!"
  },
  {
    src: "poze/poza19.jpeg",
    data: "",
    descriere: "Noi când încercam să fim retro."
  },
  {
    src: "poze/poza20.jpeg",
    data: "",
    descriere: "Tineri îndrăgostiți."
  },
  {
    src: "poze/poza21.jpeg",
    data: "31 Decembrie 2022",
    descriere: "Primul revelion împreună."
  }
];

// ============================================================
// 7. MOTIVELE TALE (poți adăuga oricâte dorești)
// ============================================================
const MOTIVE = [
  "Pentru felul în care îmi faci ziua mai bună doar printr-un simplu zâmbet.",
  "Pentru că lângă tine mă simt mereu liniștit și acasă, oriunde am fi.",
  "Pentru modul în care râzi și îmi dai o energie bună chiar și în cele mai grele zile."
];

// ============================================================
// 8. IDEILE TALE DE ACTIVITĂȚI / DATE NIGHT (poți adăuga oricâte dorești)
// ============================================================
const IDEI_DATE = [
  "Azi alegem un film fără să ne uităm înainte la trailer.",
  "Ieșim la o plimbare seară cu mașina și punem doar piesele noastre preferate.",
  "Gătim împreună ceva ce nu am mai încercat până acum."
];

// ============================================================
// 9. BILEȚELE PENTRU BORCANUL CU SURPRIZE (poți adăuga oricâte dorești)
// ============================================================
const BILETE_BORCAN = [
  "Trimite-mi chiar acum un selfie cu fața pe care o faci când citești asta ♥",
  "Mini-provocare: Spune-mi primul lucru la care te-ai gândit azi dimineață când te-ai trezit.",
  "Orice s-ar întâmpla azi, vreau să știi că sunt extrem de mândru de tine!",
  "Următoarea dată când ne vedem, îmi datorezi o îmbrățișare de minimum 20 de secunde.",
  "Scrie-mi pe WhatsApp un singur cuvânt care descrie ce ai chef să facem diseară.",
  "Dacă ai avut o zi aglomerată, ia o pauză de 2 minute acum și respiră adânc. Sunt mereu lângă tine.",
  "Mini-provocare: Alege o melodie care îți aduce aminte de noi și trimite-mi-o acum.",
  "Ești persoana mea preferată din toată lumea asta, fără nicio ezitare.",
  "Când ne vedem azi, ai dreptul la un pupic pe frunte și unul pe nas.",
  "Spune-mi o poftă pe care o ai acum — poate se rezolvă mai repede decât crezi 😉",
  "Îți mulțumesc pentru toate momentele noastre, de la liceu și până azi ♥",
  "Mini-provocare: Fă-mi un compliment neașteptat pe WhatsApp chiar acum!"
];

// ============================================================
// 10. CUPOANE VIP DE RĂSFĂȚ (poți adăuga oricâte dorești)
// ============================================================
const CUPOANE = [
  {
    titlu: "Mic dejun la pat",
    descriere: "Îți pregătesc și îți aduc la pat exact ce îți poftește inima dimineața."
  },
  {
    titlu: "Alegi tu unde mâncăm",
    descriere: "Tu decizi restaurantul sau comanda de azi, fără niciun comentariu din partea mea."
  },
  {
    titlu: "Maraton de filme la alegerea ta",
    descriere: "Tu alegi filmul sau serialul, iar eu mă ocup de snacks-uri și atmosferă."
  },
  {
    titlu: "Masaj de 30 de minute",
    descriere: "Un masaj relaxant complet, oricând simți că ai avut o zi obositoare."
  },
  {
    titlu: "Scapi de o treabă azi",
    descriere: "Preiau eu o sarcină sau o treabă pe care nu ai chef să o faci astăzi."
  },
  {
    titlu: "Plimbare nocturnă cu mașina",
    descriere: "Ieșim la o plimbare seara cu playlist-ul tău preferat pe fundal."
  },
  {
    titlu: "Desertul tău preferat, livrat instant",
    descriere: "Orice dulce îți dorești acum, mă ocup să ajungă la tine."
  },
  {
    titlu: "Seară de gătit împreună",
    descriere: "Gătim rețeta aleasă de tine, iar eu spăl toate vasele la final."
  },
  {
    titlu: "O dorință fără întrebări",
    descriere: "Valabil pentru o dorință spontană pe care o îndeplinesc pe loc."
  },
  {
    titlu: "Zi de răsfăț complet",
    descriere: "Tu te relaxezi, iar eu am grijă de tot ce ai nevoie pe parcursul zilei."
  },
  {
    titlu: "Alegi tu muzica toată ziua",
    descriere: "Control total asupra playlist-ului în mașină și acasă."
  },
  {
    titlu: "Băutura ta preferată adusă la tine",
    descriere: "Îți aduc cafeaua, ceaiul sau băutura ta preferată exact când ai nevoie."
  },
  {
    titlu: "Îmbrățișare lungă de reîncărcare",
    descriere: "Valabil oricând ai nevoie de liniște și să uiți de tot stresul."
  },
  {
    titlu: "Date night surpriză organizat de mine",
    descriere: "Tu doar te pregătești, iar eu organizez toată ieșirea de la A la Z."
  },
  {
    titlu: "Ședință foto personală",
    descriere: "Îți fac poze până iese cadrul perfect, cu toată răbdarea din lume."
  },
  {
    titlu: "Card «Ai avut dreptate»",
    descriere: "Îl poți folosi oricând într-o mică dezbatere, cu efect imediat."
  },
  {
    titlu: "Picnic sau apus împreună",
    descriere: "Mergem să vedem apusul într-un loc fain, cu gustări pregătite."
  },
  {
    titlu: "Somn de voie fără alarmă",
    descriere: "Dimineața asta nu te trezește nimeni și ai parte de liniște deplină."
  },
  {
    titlu: "Alegi tu activitatea de weekend",
    descriere: "Tu faci planul pentru ziua noastră liberă, eu vin cu entuziasmul."
  },
  {
    titlu: "O mică surpriză din suflet",
    descriere: "O mică atenție surpriză la următoarea noastră întâlnire."
  }
];

// ============================================================
// 11. SUGESTII RAPIDE PENTRU DORINȚE (opțional — poți adăuga oricâte)
// ============================================================
const SUGESTII_DORINTE = [
  "Mi-e poftă de ceva dulce azi 🍫",
  "Să ieșim la o plimbare cu mașina diseară 🚗",
  "O îmbrățișare lungă când ne vedem ♥",
  "Să ne uităm la un film împreună 🎬"
];