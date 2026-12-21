const WORDS = [
  "las", "drzewo", "lisc", "trawa", "mech", "sosna", "dab", "buk",
  "brzoza", "klon", "wierzba", "topola", "jodla", "swierk", "leszczyna", "jezyna",
  "malina", "borowka", "grzyb", "polana", "laka", "pole", "zboze", "pszenica",
  "owies", "sloma", "siano", "gleba", "piasek", "glina", "kamien", "skala",
  "gora", "szczyt", "dolina", "wzgorze", "jaskinia", "rzeka", "strumien", "potok",
  "staw", "jezioro", "morze", "ocean", "fala", "brzeg", "plaza", "zatoka",
  "wyspa", "port", "burza", "deszcz", "snieg", "grad", "mgla", "wiatr",
  "chmura", "slonce", "ksiezyc", "gwiazda", "niebo", "zorza", "tecza", "rosa",
  "lod", "mroz", "upal", "susza", "powodz", "zrodlo", "wodospad", "bagno",
  "wrzos", "paproc", "bluszcz", "pokrzywa", "koniczyna", "stokrotka", "mak", "rumianek",
  "lawenda", "roza", "tulipan", "slonecznik", "fiolek", "bez", "jarzebina", "kasztan",
  "orzech", "zoladz", "szyszka", "modrzew", "cis", "lipa", "kaktus", "aloes",
  "piwonia", "nagietek", "bratek", "konwalia", "zurawina", "poziomka", "szalwia", "mieta",
  "bazylia", "oregano", "tymianek", "rozmaryn", "koper", "koperek", "natka", "pietruszka",
  "seler", "imbir", "cynamon", "wanilia", "kminek", "kolendra", "szczaw", "rukola",
  "szpinak", "jarmuz", "pies", "kot", "kon", "krowa", "owca", "koza",
  "swinia", "kura", "kaczka", "ges", "indyk", "golab", "wrobel", "sikora",
  "sroka", "wrona", "kruk", "orzel", "sowa", "jaskolka", "bocian", "czapla",
  "wilk", "lis", "niedzwiedz", "dzik", "sarna", "jelen", "los", "zubr",
  "zajac", "wiewiorka", "jez", "borsuk", "kuna", "wydra", "bobr", "zaba",
  "zolw", "waz", "jaszczurka", "slimak", "pszczola", "osa", "mrowka", "komar",
  "mucha", "motyl", "wazka", "pajak", "karp", "szczupak", "sum", "lin",
  "sandacz", "dorsz", "sledz", "losos", "pstrag", "foka", "delfin", "wieloryb",
  "rekin", "meduza", "koral", "nietoperz", "mysz", "szczur", "chomik", "krolik",
  "papuga", "kanarek", "kos", "drozd", "szpak", "gil", "dudek", "labedz",
  "jastrzab", "mewa", "zuraw", "zieba", "czyz", "szczygiel", "rudzik", "sojka",
  "zimorodek", "makrela", "sardynka", "okon", "leszcz", "karas", "swierszcz", "trzmiel",
  "biedronka", "kleszcz", "swietlik", "konik", "cma", "chleb", "bulka", "maslo",
  "ser", "mleko", "jogurt", "smietana", "kefir", "twarog", "jajko", "miod",
  "cukier", "sol", "pieprz", "maka", "kasza", "ryz", "makaron", "ziemniak",
  "burak", "marchew", "cebula", "czosnek", "por", "ogorek", "pomidor", "salata",
  "kapusta", "kalafior", "brokul", "dynia", "fasola", "groch", "soczewica", "jablko",
  "gruszka", "sliwka", "wisnia", "czeresnia", "morela", "brzoskwinia", "banan", "pomarancza",
  "cytryna", "limonka", "grejpfrut", "winogrono", "arbuz", "melon", "truskawka", "porzeczka",
  "agrest", "figa", "daktyl", "migdal", "herbata", "kawa", "kakao", "sok",
  "kompot", "woda", "piwo", "wino", "zupa", "rosol", "bulion", "gulasz",
  "schab", "kotlet", "kielbasa", "szynka", "boczek", "pasztet", "nalesnik", "pierog",
  "knedel", "kluska", "racuch", "owsianka", "musli", "tort", "ciastko", "herbatnik",
  "paczek", "precel", "olej", "ocet", "musztarda", "ketchup", "chrzan", "majonez",
  "dzem", "powidlo", "czekolada", "baton", "lody", "cukierek", "budyn", "kisiel",
  "galaretka", "piernik", "kartofel", "bigos", "zurek", "krupnik", "barszcz", "chlodnik",
  "sznycel", "stek", "pieczen", "sernik", "szarlotka", "babka", "rogal", "obwarzanek",
  "dom", "mieszkanie", "pokoj", "kuchnia", "lazienka", "sypialnia", "balkon", "taras",
  "strych", "piwnica", "ogrod", "plot", "brama", "furtka", "schody", "korytarz",
  "okno", "drzwi", "sciana", "podloga", "sufit", "dach", "komin", "piec",
  "kaloryfer", "lampa", "zarowka", "swieca", "lustro", "dywan", "zaslona", "firanka",
  "poduszka", "koc", "koldra", "materac", "lozko", "sofa", "fotel", "stolik",
  "krzeslo", "polka", "szafa", "szafka", "szuflada", "biurko", "blat", "zlew",
  "umywalka", "wanna", "prysznic", "toaleta", "kran", "rura", "zawor", "garnek",
  "patelnia", "czajnik", "imbryk", "talerz", "miska", "kubek", "szklanka", "widelec",
  "noz", "lyzka", "deska", "sitko", "tarka", "waza", "taca", "miotla",
  "szufelka", "wiadro", "gabka", "scierka", "proszek", "mydlo", "recznik", "klucz",
  "zamek", "klamka", "dzwonek", "domofon", "skrzynka", "obraz", "ramka", "wazon",
  "doniczka", "kwiat", "kosz", "smietnik", "mlotek", "srubokret", "kombinerki", "pilnik",
  "wiertarka", "gwozdz", "sruba", "nakretka", "linka", "sznur", "lina", "drut",
  "nitka", "igla", "nozyczki", "miarka", "poziomica", "pedzel", "drabina", "taczka",
  "latarka", "bateria", "akumulator", "kompas", "mapa", "lupa", "mikroskop", "teleskop",
  "koszula", "spodnie", "sukienka", "spodnica", "bluza", "sweter", "kurtka", "plaszcz",
  "palto", "szalik", "czapka", "rekawiczka", "skarpeta", "but", "sandal", "kapelusz",
  "pasek", "krawat", "marynarka", "kamizelka", "fartuch", "pizama", "szlafrok", "kieszen",
  "guzik", "suwak", "haft", "koronka", "welna", "bawelna", "jedwab", "len",
  "torba", "plecak", "walizka", "portfel", "parasol", "miasto", "wies", "ulica",
  "aleja", "plac", "rynek", "most", "wiadukt", "tunel", "park", "skwer",
  "fontanna", "pomnik", "kosciol", "cerkiew", "ratusz", "urzad", "poczta", "bank",
  "apteka", "szpital", "klinika", "przychodnia", "szkola", "liceum", "uczelnia", "biblioteka",
  "muzeum", "teatr", "kino", "opera", "stadion", "basen", "hala", "dworzec",
  "lotnisko", "sklep", "targ", "bazar", "kiosk", "piekarnia", "cukiernia", "rzeznik",
  "warzywniak", "kwiaciarnia", "ksiegarnia", "tramwaj", "autobus", "pociag", "metro", "taksowka",
  "rower", "hulajnoga", "samochod", "ciezarowka", "ambulans", "straz", "chodnik", "pasy",
  "kamienica", "blok", "wiezowiec", "kawiarnia", "restauracja", "hotel", "hostel", "pensjonat",
  "molo", "latarnia", "peron", "wagon", "lokomotywa", "kierownica", "hamulec", "silnik",
  "kolo", "opona", "prom", "statek", "jacht", "skuter", "motocykl", "glowa",
  "twarz", "oko", "ucho", "nos", "usta", "zab", "jezyk", "warga",
  "broda", "wlos", "szyja", "ramie", "lokiec", "dlon", "palec", "paznokiec",
  "kciuk", "nadgarstek", "serce", "pluco", "watroba", "nerka", "zoladek", "brzuch",
  "plecy", "biodro", "udo", "kolano", "lydka", "kostka", "stopa", "pieta",
  "skora", "krew", "kosc", "miesien", "nerw", "oddech", "usmiech", "rano",
  "poludnie", "wieczor", "noc", "swit", "dzien", "tydzien", "miesiac", "rok",
  "pora", "wiosna", "lato", "jesien", "zima", "poniedzialek", "wtorek", "sroda",
  "czwartek", "piatek", "sobota", "niedziela", "styczen", "luty", "marzec", "kwiecien",
  "maj", "czerwiec", "lipiec", "sierpien", "wrzesien", "pazdziernik", "listopad", "grudzien",
  "godzina", "minuta", "sekunda", "chwila", "epoka", "era", "wiek", "ksiazka",
  "gazeta", "zeszyt", "dlugopis", "olowek", "kredka", "gumka", "temperowka", "linijka",
  "cyrkiel", "notes", "list", "koperta", "znaczek", "telefon", "komputer", "laptop",
  "tablet", "ekran", "klawiatura", "drukarka", "skaner", "aparat", "radio", "telewizor",
  "pilot", "sluchawka", "mikrofon", "glosnik", "zegar", "budzik", "kalendarz", "moneta",
  "banknot", "pionek", "karta", "pilka", "rakieta", "narty", "sanki", "lyzwa",
  "gitara", "skrzypce", "fortepian", "beben", "flet", "trabka", "pudlo", "skrzynia",
  "koszyk", "flaga", "bilet", "droga", "sciezka", "trakt", "szosa", "autostrada",
  "granica", "kierunek", "polnoc", "wschod", "zachod", "srodek", "kraniec", "poczatek",
  "koniec", "cisza", "halas", "echo", "cieplo", "zimno", "swiatlo", "cien",
  "kolor", "barwa", "ksztalt", "kwadrat", "trojkat", "linia", "kropka", "liczba",
  "cyfra", "suma", "roznica", "bieg", "skok", "rzut", "chwyt", "krok",
  "taniec", "spiew", "szept", "krzyk", "smiech", "placz", "podroz", "wyprawa",
  "spacer", "marsz", "praca", "nauka", "lekcja", "egzamin", "zakup", "prezent",
  "marzenie", "pamiec", "mysl", "slowo", "zdanie", "pytanie", "odpowiedz", "prawda",
  "falsz", "blad", "traf", "szansa", "ryzyko", "wolnosc", "odwaga", "madrosc",
  "nadzieja", "radosc", "tesknota", "sila", "energia", "moc", "prad", "farma",
  "obora", "stajnia", "kurnik", "pasieka", "mlyn", "tartak", "huta", "kopalnia",
  "szyb", "sad", "winnica", "pustynia", "oaza", "lodowiec", "palac", "dworek",
  "chata", "szalas", "namiot", "wieza", "mur", "fosa", "lekarz", "piekarz",
  "stolarz", "murarz", "rolnik", "rybak", "gornik", "kowal", "zegarmistrz", "kucharz",
  "kelner", "marynarz", "strazak", "nauczyciel", "uczen", "student", "malarz", "rzezbiarz",
  "poeta", "pisarz", "aktor", "spiewak", "tancerz", "trener", "ogrodnik", "lesnik",
  "weterynarz", "farmaceuta", "listonosz", "kierowca", "mechanik", "elektryk", "hydraulik", "krawiec",
  "szewc", "drukarz", "dziennikarz", "fotograf", "architekt", "inzynier", "mama", "tata",
  "babcia", "dziadek", "corka", "syn", "brat", "siostra", "wuj", "ciocia",
  "kuzyn", "wnuk", "rodzice", "dziecko", "niemowle", "przyjaciel", "sasiad", "gosc",
  "gospodarz", "cichy", "glosny", "jasny", "ciemny", "cieply", "zimny", "suchy",
  "mokry", "szybki", "wolny", "lekki", "ciezki", "duzy", "maly", "wysoki",
  "niski", "szeroki", "waski", "gleboki", "plytki", "ostry", "tepy", "gladki",
  "chropawy", "miekki", "twardy", "slodki", "slony", "gorzki", "swiezy", "stary",
  "nowy", "mlody", "czysty", "brudny", "pusty", "pelny", "prosty", "krzywy",
  "rowny", "wesoly", "smutny", "spokojny", "grozny", "dzielny", "zielony", "niebieski",
  "czerwony", "zolty", "bialy", "czarny", "szary", "brazowy", "rozowy", "fioletowy",
  "srebrny", "zloty", "bursztyn", "miedz", "stal", "zelazo", "aluminium", "beton",
  "cegla", "drewno", "wegiel", "grafit", "diament", "kwarc", "marmur", "granit",
  "butelka", "sloik", "dzbanek", "konewka", "lejek", "korkociag", "otwieracz", "chochla",
  "durszlak", "toster", "blender", "mikser", "ekspres", "lodowka", "zmywarka", "pralka",
  "suszarka", "odkurzacz", "zelazko", "szczotka", "grzebien", "krem", "szampon", "perfumy",
  "brzytwa", "obrus", "serwetka", "zyrandol", "gniazdko", "licznik", "grzejnik", "kominek",
  "zapalka", "zapalniczka", "popiol", "dym", "iskra", "ogien", "lopata", "grabie",
  "motyka", "sekator", "studnia", "szopa", "altana", "pergola", "hustawka", "hamak",
  "lezak", "markiza", "ryba", "ptak", "owad", "gad", "plaz", "ssak",
  "zwierze", "stado", "gniazdo", "nora", "bat", "rog", "grzywa", "ogon",
  "siersc", "pysk", "dziob", "pazur", "skrzydlo", "pioro", "luk", "loch",
  "wiatrak", "arkady", "kolumna", "rzezba", "tablica", "napis", "szyld", "neon",
  "witryna", "tor", "rozklad", "miejsce", "bagaz", "samolot", "pas", "rama",
];

export { WORDS };

const SYMBOLS = "!@#$%^&*-_=+?";

export function randInt(max) {
  if (!Number.isInteger(max) || max <= 0) throw new Error("max");
  if (typeof crypto === "undefined" || !crypto.getRandomValues) {
    throw new Error("no-crypto");
  }
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let x = 0;
  do {
    crypto.getRandomValues(buf);
    x = buf[0];
  } while (x >= limit);
  return x % max;
}

export function cap(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function phraseBits(settings) {
  const n = settings.words;
  let bits = n * Math.log2(WORDS.length);
  if (settings.caps === "random") bits += n;
  if (settings.digit) bits += Math.log2(10) + Math.log2(n);
  if (settings.symbol) bits += Math.log2(SYMBOLS.length) + Math.log2(n);
  return bits;
}

export function charSets(settings) {
  const similar = settings.avoidSimilar;
  const lower = similar ? "abcdefghijkmnpqrstuvwxyz" : "abcdefghijklmnopqrstuvwxyz";
  const upper = similar ? "ABCDEFGHJKMNPQRSTUVWXYZ" : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const digits = similar ? "23456789" : "0123456789";
  const sets = [];
  if (settings.lower) sets.push(lower);
  if (settings.upper) sets.push(upper);
  if (settings.numbers) sets.push(digits);
  if (settings.specials) sets.push(SYMBOLS);
  return sets;
}

export function charBits(settings) {
  const sets = charSets(settings);
  const all = new Set(sets.join(""));
  if (!all.size) return 0;
  return settings.length * Math.log2(all.size);
}

export function makePhrase(settings, rng) {
  const parts = [];
  for (let i = 0; i < settings.words; i++) {
    let word = WORDS[rng(WORDS.length)];
    if (settings.caps === "title") word = cap(word);
    else if (settings.caps === "random" && rng(2) === 1) word = cap(word);
    parts.push({ word, suffix: "" });
  }
  if (settings.digit) {
    const i = rng(settings.words);
    parts[i].suffix += String(rng(10));
  }
  if (settings.symbol) {
    const i = rng(settings.words);
    parts[i].suffix += SYMBOLS[rng(SYMBOLS.length)];
  }
  return parts;
}

export function joinParts(parts, separator) {
  return parts.map((part) => part.word + part.suffix).join(separator);
}

export function rerollPart(parts, index, settings, rng) {
  const current = parts[index].word.toLowerCase();
  let word = WORDS[rng(WORDS.length)];
  for (let i = 0; i < 8 && word === current; i++) word = WORDS[rng(WORDS.length)];
  const wasCap = parts[index].word[0] !== parts[index].word[0].toLowerCase();
  if (settings.caps === "title" || (settings.caps === "random" && wasCap)) word = cap(word);
  return parts.map((part, i) => (i === index ? { word, suffix: part.suffix } : part));
}

export function makeChars(settings, rng) {
  const sets = charSets(settings);
  if (!sets.length) throw new Error("no-sets");
  if (settings.length < sets.length) throw new Error("too-short");
  const all = sets.join("");
  const valid = (text) => sets.every((set) => [...text].some((ch) => set.includes(ch)));
  for (let attempt = 0; attempt < 200; attempt++) {
    let text = "";
    for (let i = 0; i < settings.length; i++) text += all[rng(all.length)];
    if (valid(text)) return text;
  }
  const chars = sets.map((set) => set[rng(set.length)]);
  while (chars.length < settings.length) chars.push(all[rng(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rng(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }
  return chars.join("");
}

export function formatBits(bits) {
  const rounded = Math.round(bits * 10) / 10;
  if (!Number.isInteger(rounded)) return `${rounded.toFixed(1).replace(".", ",")} bita`;
  return `${rounded} ${bitNoun(rounded)}`;
}

function bitNoun(n) {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return "bit";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "bity";
  return "bitów";
}

export function plural(n, one, few, many) {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  let form = many;
  if (abs === 1) form = one;
  else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) form = few;
  return `${n} ${form}`;
}

export function formatAttack(bits, guessesPerSecond) {
  const log10s = (bits - 1) * Math.log10(2) - Math.log10(guessesPerSecond);
  if (!Number.isFinite(log10s)) return "poza skalą";
  if (log10s < 0) return "ułamek sekundy";
  const year = 365.25 * 24 * 3600;
  const log10years = log10s - Math.log10(year);
  if (log10years >= 12) return "dłużej niż bilion lat";
  if (log10years >= 9) return "miliardy lat";
  if (log10years >= 6) return "miliony lat";
  if (log10years >= 3) {
    const years = 10 ** log10years;
    if (years > 999) return "tysiące lat";
  }
  const seconds = 10 ** log10s;
  return `średnio ${formatDuration(seconds)}`;
}

function formatDuration(seconds) {
  const steps = [
    [60, "sekundę", "sekundy", "sekund"],
    [60, "minutę", "minuty", "minut"],
    [24, "godzinę", "godziny", "godzin"],
    [365.25, "dzień", "dni", "dni"],
    [1e12, "rok", "lata", "lat"],
  ];
  let value = seconds;
  let label = steps[0];
  for (let i = 0; i < steps.length - 1; i++) {
    if (value < steps[i][0]) {
      label = steps[i];
      break;
    }
    value /= steps[i][0];
    label = steps[i + 1];
  }
  const n = Math.max(1, Math.round(value));
  return plural(n, label[1], label[2], label[3]);
}

export function strengthLabel(bits) {
  if (bits < 45) return { id: "bad", name: "Za krótkie" };
  if (bits < 65) return { id: "warn", name: "Na zwykłe konta" };
  if (bits < 80) return { id: "good", name: "Mocne" };
  return { id: "best", name: "Bardzo mocne" };
}

export function adviceFor(bits) {
  if (bits < 45) return "Dodaj słowa albo znaki. Takiej frazy nie używaj do niczego ważnego.";
  if (bits < 65) return "Wystarczy tam, gdzie serwis blokuje zgadywanie. Do banku i poczty dobierz 8 słów.";
  if (bits < 80) return "Dobre hasło do większości kont. Przy szybkim haszu zapas jest umiarkowany.";
  return "Duży zapas, także gdyby ktoś sprawdzał skrót hasła bardzo szybko.";
}

const KEY = "klucz-ustawienia-v1";

const DEFAULTS = {
  mode: "phrase",
  words: 6,
  separator: "-",
  caps: "none",
  digit: false,
  symbol: false,
  length: 16,
  lower: true,
  upper: true,
  numbers: true,
  specials: false,
  avoidSimilar: true,
};

function clamp(n, min, max) {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function loadSettings() {
  const out = { ...DEFAULTS };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return out;
    const parsed = JSON.parse(raw);
    for (const key of Object.keys(DEFAULTS)) {
      if (typeof parsed[key] === typeof DEFAULTS[key]) out[key] = parsed[key];
    }
  } catch {
    return { ...DEFAULTS };
  }
  out.words = clamp(out.words, 3, 8);
  out.length = clamp(out.length, 8, 64);
  if (!["-", " ", ".", ""].includes(out.separator)) out.separator = "-";
  if (!["none", "title", "random"].includes(out.caps)) out.caps = "none";
  if (!["phrase", "chars"].includes(out.mode)) out.mode = "phrase";
  return out;
}

if (typeof document !== "undefined") boot();

function boot() {
  const $ = (id) => document.getElementById(id);
  let settings = loadSettings();
  let current = { text: "", parts: null };

  function persist() {
    try {
      const saved = {};
      for (const key of Object.keys(DEFAULTS)) saved[key] = settings[key];
      localStorage.setItem(KEY, JSON.stringify(saved));
    } catch {
      /* tryb prywatny albo pełna pamięć */
    }
  }

  function showError(msg) {
    const el = $("error");
    el.hidden = !msg;
    el.textContent = msg || "";
  }

  function setFeedback(msg) {
    $("feedback").textContent = msg;
  }

  function renderMode() {
    $("phrase-settings").hidden = settings.mode !== "phrase";
    $("char-settings").hidden = settings.mode !== "chars";
    document.querySelectorAll('input[name="mode"]').forEach((el) => {
      el.checked = el.value === settings.mode;
    });
  }

  function renderControls() {
    $("words").value = String(settings.words);
    $("words-out").textContent = String(settings.words);
    $("separator").value = settings.separator;
    $("caps").value = settings.caps;
    $("digit").checked = settings.digit;
    $("symbol").checked = settings.symbol;
    $("length").value = String(settings.length);
    $("length-out").textContent = String(settings.length);
    $("lower").checked = settings.lower;
    $("upper").checked = settings.upper;
    $("numbers").checked = settings.numbers;
    $("specials").checked = settings.specials;
    $("avoid").checked = settings.avoidSimilar;
    renderMode();
  }

  function bitsNow() {
    return settings.mode === "phrase" ? phraseBits(settings) : charBits(settings);
  }

  function renderMeter() {
    if (!current.text) return;
    const bits = bitsNow();
    const info = strengthLabel(bits);
    const verdict = $("verdict");
    verdict.className = `verdict ${info.id}`;
    verdict.replaceChildren();
    const strong = document.createElement("strong");
    strong.textContent = info.name;
    const approx = settings.mode === "chars" ? "około " : "";
    verdict.append(strong, ` · ${approx}${formatBits(bits)}`);
    const meter = $("meter");
    meter.style.width = `${Math.max(8, Math.min(100, (bits / 90) * 100))}%`;
    meter.className = info.id;
    $("online").textContent = `Logowanie, 10 prób na sekundę: ${formatAttack(bits, 10)}.`;
    $("offline").textContent = `Szybki skrót, bilion prób na sekundę: ${formatAttack(bits, 1e12)}.`;
    $("advice").textContent = adviceFor(bits);
  }

  function renderHelp() {
    $("secret-help").textContent = settings.mode === "phrase"
      ? "Kliknij słowo, aby wymienić tylko je. Reszta frazy zostaje."
      : "Znaki są losowane równomiernie. Hasło ma znak z każdego włączonego zestawu.";
  }

  function renderSecret() {
    const box = $("secret");
    box.classList.toggle("joined", settings.mode === "phrase" && settings.separator === "" && !!current.text);
    box.replaceChildren();
    if (!current.text) {
      const p = document.createElement("p");
      p.className = "placeholder";
      p.textContent = "Hasło wyczyszczone.";
      box.append(p);
      return;
    }
    if (settings.mode === "chars" || !current.parts) {
      const p = document.createElement("p");
      p.className = "chars";
      p.tabIndex = 0;
      p.textContent = current.text;
      p.setAttribute("aria-label", `Hasło: ${current.text}`);
      box.append(p);
      return;
    }
    current.parts.forEach((part, index) => {
      if (index > 0 && settings.separator) {
        const sep = document.createElement("span");
        sep.className = "sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = settings.separator;
        box.append(sep);
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word";
      const shown = part.word + part.suffix;
      btn.textContent = shown;
      btn.setAttribute("aria-label", `Słowo ${index + 1}: ${shown}. Wylosuj inne`);
      btn.addEventListener("click", () => {
        try {
          current.parts = rerollPart(current.parts, index, settings, randInt);
          current.text = joinParts(current.parts, settings.separator);
          setFeedback("");
          renderSecret();
          const buttons = $("secret").querySelectorAll(".word");
          if (buttons[index]) buttons[index].focus();
        } catch {
          showError("Nie udało się wymienić słowa.");
        }
      });
      box.append(btn);
    });
  }

  function generate() {
    try {
      if (settings.mode === "phrase") {
        current.parts = makePhrase(settings, randInt);
        current.text = joinParts(current.parts, settings.separator);
      } else {
        current.parts = null;
        current.text = makeChars(settings, randInt);
      }
      showError("");
      setFeedback("");
      renderHelp();
      renderSecret();
      renderMeter();
    } catch (err) {
      const code = err && err.message;
      if (code === "no-sets") showError("Wybierz przynajmniej jeden zestaw znaków.");
      else if (code === "too-short") showError("Długość jest mniejsza niż liczba zestawów. Zwiększ ją albo wyłącz zestaw.");
      else if (code === "no-crypto") showError("Ta przeglądarka nie udostępnia bezpiecznego losowania.");
      else showError("Nie udało się wylosować hasła. Spróbuj ponownie.");
    }
  }

  function clearSecret() {
    current = { text: "", parts: null };
    renderSecret();
    $("verdict").replaceChildren();
    $("verdict").className = "verdict";
    $("online").textContent = "";
    $("offline").textContent = "";
    $("advice").textContent = "";
    $("secret-help").textContent = "Wylosuj nowe hasło, gdy będzie potrzebne.";
    $("meter").style.width = "0";
    $("meter").className = "";
    setFeedback("Hasło wyczyszczone. Nie było zapisane.");
  }

  async function copySecret() {
    if (!current.text) {
      setFeedback("Nie ma hasła do skopiowania.");
      return;
    }
    try {
      await navigator.clipboard.writeText(current.text);
      setFeedback("Skopiowane. Wklej je w docelowe pole i wyczyść tę kartę.");
    } catch {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents($("secret"));
      sel.removeAllRanges();
      sel.addRange(range);
      setFeedback("Schowek zablokowany. Hasło jest zaznaczone — użyj Ctrl+C lub Cmd+C.");
    }
  }

  function renderNet() {
    $("net").textContent = navigator.onLine
      ? "Nic nie wychodzi z przeglądarki."
      : "Jesteś offline — generator działa.";
  }

  document.querySelectorAll('input[name="mode"]').forEach((el) => {
    el.addEventListener("change", () => {
      if (!el.checked) return;
      settings.mode = el.value;
      renderMode();
      persist();
      generate();
    });
  });

  $("words").addEventListener("input", () => {
    $("words-out").textContent = $("words").value;
  });
  $("words").addEventListener("change", () => {
    settings.words = clamp(Number($("words").value), 3, 8);
    persist();
    generate();
  });
  $("separator").addEventListener("change", () => {
    settings.separator = $("separator").value;
    persist();
    generate();
  });
  $("caps").addEventListener("change", () => {
    settings.caps = $("caps").value;
    persist();
    generate();
  });
  $("digit").addEventListener("change", () => {
    settings.digit = $("digit").checked;
    persist();
    generate();
  });
  $("symbol").addEventListener("change", () => {
    settings.symbol = $("symbol").checked;
    persist();
    generate();
  });
  $("length").addEventListener("input", () => {
    $("length-out").textContent = $("length").value;
  });
  $("length").addEventListener("change", () => {
    settings.length = clamp(Number($("length").value), 8, 64);
    persist();
    generate();
  });

  const checks = [
    ["lower", "lower"],
    ["upper", "upper"],
    ["numbers", "numbers"],
    ["specials", "specials"],
    ["avoid", "avoidSimilar"],
  ];
  for (const [id, key] of checks) {
    $(id).addEventListener("change", () => {
      settings[key] = $(id).checked;
      persist();
      generate();
    });
  }

  $("generate").addEventListener("click", generate);
  $("copy").addEventListener("click", () => {
    copySecret();
  });
  $("clear").addEventListener("click", clearSecret);
  $("settings").addEventListener("submit", (event) => event.preventDefault());

  document.addEventListener("keydown", (event) => {
    if (event.key !== "n" && event.key !== "N") return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (target && target.closest && target.closest("input, textarea, select, [contenteditable='true']")) return;
    event.preventDefault();
    generate();
  });

  window.addEventListener("online", renderNet);
  window.addEventListener("offline", renderNet);

  renderControls();
  renderNet();
  generate();
}
