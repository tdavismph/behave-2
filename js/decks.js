/* Behave! version 2: topic decks.
   DECKS lists the decks players can pick. A deck is offered only if it has cards
   (spicyOnly decks only when the spice setting is above "No Thank You").
   DECK_CARDS gives each deck its card ids; every card belongs to exactly one deck,
   except Faux Pas cards, which stay general. game.js sets card.deck from this list. */
window.DECKS = [
  { id: "psych", icon: "🧠", color: "#2f6fd6",
    name: { en: "Psychology and the Mind", es: "Psicología y mente", de: "Psychologie und Geist", ro: "Psihologie și minte" },
    desc: { en: "Memory, perception, thinking errors, personality, happiness",
            es: "Memoria, percepción, errores de pensamiento, personalidad, felicidad",
            de: "Gedächtnis, Wahrnehmung, Denkfehler, Persönlichkeit, Glück",
            ro: "Memorie, percepție, erori de gândire, personalitate, fericire" } },
  { id: "social", icon: "👥", color: "#8e44ad",
    name: { en: "Social Life and Influence", es: "Vida social e influencia", de: "Soziales Leben und Einfluss", ro: "Viață socială și influență" },
    desc: { en: "Persuasion, conformity, groups, helping, lying, first impressions",
            es: "Persuasión, conformidad, grupos, ayuda, mentiras, primeras impresiones",
            de: "Überzeugen, Konformität, Gruppen, Helfen, Lügen, erste Eindrücke",
            ro: "Persuasiune, conformism, grupuri, ajutor, minciuni, primele impresii" } },
  { id: "change", icon: "🔁", color: "#27ae60",
    name: { en: "Behaviour Change and Health Habits", es: "Cambio de conducta y hábitos de salud", de: "Verhaltensänderung und Gesundheitsgewohnheiten", ro: "Schimbarea comportamentului și obiceiuri de sănătate" },
    desc: { en: "Behaviour models, nudges, defaults, Barrier Analysis, public health",
            es: "Modelos de conducta, empujoncitos, opciones por defecto, Análisis de Barreras, salud pública",
            de: "Verhaltensmodelle, Nudges, Voreinstellungen, Barrier Analysis, öffentliche Gesundheit",
            ro: "Modele de comportament, nudge-uri, opțiuni implicite, Analiza Barierelor, sănătate publică" } },
  { id: "love", icon: "💘", color: "#c0392b", spicyOnly: true,
    name: { en: "Love, Dating and Attraction", es: "Amor, citas y atracción", de: "Liebe, Dating und Anziehung", ro: "Dragoste, întâlniri și atracție" },
    desc: { en: "Attraction, kissing, relationships, sex research",
            es: "Atracción, besos, relaciones, investigación sobre sexo",
            de: "Anziehung, Küssen, Beziehungen, Sexforschung",
            ro: "Atracție, sărutat, relații, cercetări despre sex" } }
  ,
  { id: "geo", code: "ge", icon: "🌍", color: "#1f7a8c",
    name: { en: "Geography and Travel", es: "Geografía y viajes", de: "Geografie und Reisen", ro: "Geografie și călătorii" },
    desc: { en: "Countries, capitals, rivers, mountains, borders", es: "Países, capitales, ríos, montañas, fronteras", de: "Länder, Hauptstädte, Flüsse, Berge, Grenzen", ro: "Țări, capitale, râuri, munți, granițe" } },
  { id: "health", code: "he", icon: "🩺", color: "#d35454",
    name: { en: "Health and Medicine", es: "Salud y medicina", de: "Gesundheit und Medizin", ro: "Sănătate și medicină" },
    desc: { en: "The body, discoveries, doctors, nurses and therapists", es: "El cuerpo, descubrimientos, médicos, enfermeras y terapeutas", de: "Der Körper, Entdeckungen, Ärzte, Pflege und Therapie", ro: "Corpul, descoperiri, medici, asistente și terapeuți" } },
  { id: "food", code: "fo", icon: "🍲", color: "#c77d1a",
    name: { en: "Food and Drink", es: "Comida y bebida", de: "Essen und Trinken", ro: "Mâncare și băutură" },
    desc: { en: "Dishes, ingredients, drinks and where they come from", es: "Platos, ingredientes, bebidas y su origen", de: "Gerichte, Zutaten, Getränke und ihre Herkunft", ro: "Feluri de mâncare, ingrediente, băuturi și originea lor" } },
  { id: "nature", code: "sc", icon: "🔬", color: "#3a8d3f",
    name: { en: "Science and Nature", es: "Ciencia y naturaleza", de: "Wissenschaft und Natur", ro: "Știință și natură" },
    desc: { en: "Animals, plants, space, chemistry, famous scientists", es: "Animales, plantas, el espacio, química, científicos famosos", de: "Tiere, Pflanzen, Weltall, Chemie, berühmte Forschende", ro: "Animale, plante, spațiu, chimie, oameni de știință celebri" } },
  { id: "lang", code: "la", icon: "🗣", color: "#5b5fc7",
    name: { en: "Language and Words", es: "Lenguas y palabras", de: "Sprache und Wörter", ro: "Limbi și cuvinte" },
    desc: { en: "Word origins, false friends, languages of the world", es: "Origen de las palabras, falsos amigos, lenguas del mundo", de: "Wortherkunft, falsche Freunde, Sprachen der Welt", ro: "Originea cuvintelor, prieteni falși, limbile lumii" } },
  { id: "faith", code: "fa", icon: "🕯", color: "#8a6d3b",
    name: { en: "Faith, Festivals and Traditions", es: "Fe, fiestas y tradiciones", de: "Glaube, Feste und Bräuche", ro: "Credință, sărbători și tradiții" },
    desc: { en: "The Bible, church history, holidays and customs", es: "La Biblia, historia de la Iglesia, fiestas y costumbres", de: "Die Bibel, Kirchengeschichte, Feiertage und Bräuche", ro: "Biblia, istoria Bisericii, sărbători și obiceiuri" } },
  { id: "invent", code: "in", icon: "💡", color: "#e0a100",
    name: { en: "Inventions and Everyday Things", es: "Inventos y objetos cotidianos", de: "Erfindungen und Alltagsdinge", ro: "Invenții și obiecte de zi cu zi" },
    desc: { en: "Who invented what, happy accidents, everyday objects", es: "Quién inventó qué, accidentes felices, objetos cotidianos", de: "Wer was erfand, glückliche Zufälle, Alltagsgegenstände", ro: "Cine ce a inventat, accidente fericite, obiecte obișnuite" } },
  { id: "money", code: "mo", icon: "💶", color: "#2e7d5b",
    name: { en: "Money and Work", es: "Dinero y trabajo", de: "Geld und Arbeit", ro: "Bani și muncă" },
    desc: { en: "Currencies, economics, jobs and the workplace", es: "Monedas, economía, empleos y el lugar de trabajo", de: "Währungen, Wirtschaft, Berufe und Arbeitswelt", ro: "Monede, economie, meserii și locul de muncă" } }
];
(function () {
  const r = (pre, list) => list.split(" ").map((n) => pre + n);
  const span = (pre, a, b) => { const o = []; for (let n = a; n <= b; n++) o.push(pre + String(n).padStart(3, "0")); return o.join(" "); };
  window.DECK_CARDS = {
    psych: r("k", "001 005 006 009 014 021 022 026 027 033 035 036 037 038 039 040 041 042 044 045 048 049 056 059 060 061 062 063 066 068 069 070 073 075 076 077 078 091 095 097 098 099 100 101 102 103 106 107 108 109 110 111 112 113 117 135 141 142 143 146 147 148 149 150")
      .concat(r("f", "001 011 013 014 015 016 018 027 028 031 039 042 043 044 050 051 052")),
    social: r("k", "002 003 004 007 008 010 011 012 013 015 020 029 030 031 043 046 047 052 053 054 058 067 071 072 092 093 094 104 105 114 115 116 127 128 129 130 131 132 133 134 136 137 138 139 140 144 151 209")
      .concat(r("f", "002 003 004 005 006 007 008 009 012 017 023 024 025 029 030 034 035 036 037 038 040 041 045 046 047 048 053 054 055")),
    change: r("k", "016 017 018 019 023 024 025 028 032 050 051 064 065 074 081 082 083 084 085 086 087 089 090 118 119 120 123 124 125 126 152 153 154 155")
      .concat(r("f", "010 019 020 021 022 026 032 033 056 057 058")),
    love: span("k", 201, 208).split(" ").concat(span("k", 210, 216).split(" "), span("f", 200, 212).split(" "), r("f", "059 060"), ["k156"])
  };
})();
