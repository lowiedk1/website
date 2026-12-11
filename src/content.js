// All site content in one place. Replace the placeholders when they are known.
// Note: the business model / pricing is deliberately left out for now.
export const BRAND = 'StudioMat';
// The logo form of the name, with its full stop: nav wordmark and footer mast.
export const LOGO = 'StudioMat.';

export const CONTACT = {
  name: 'Lowie de Keyser',
  city: 'Gent',
  email: 'lowiedk04@gmail.com',
  phone: '+32 499 26 61 06',
  phoneHref: '+32499266106',
};

export const STEPS = [
  { title: 'Betalen', text: 'Contactloos aan de machine, met bankkaart, Apple Pay of Google Pay.' },
  { title: 'Inschuiven', text: 'De mat gaat rechtop in de opening bovenaan en wordt naar binnen getrokken.' },
  { title: 'Borstelen', text: 'Twee zachte borstelrollen reinigen beide kanten tegelijk.' },
  { title: 'UV-C-behandeling', text: 'Vier UV-C-lampen behandelen de mat in een volledig gesloten kamer.' },
  { title: 'Opgerold klaar', text: 'De mat komt droog en opgerold uit de bak onderaan.' },
];

// Why a mat needs more than a spray. General facts about mats and UV-C only:
// no percentages and no claims about this machine's own lab results until there
// is a test report. Keep the source of every study in a comment here.
export const WHY = {
  title: 'Je leden wassen hun kleding na elke les. Hun mat bijna nooit.',
  text: 'Terwijl net die mat al het zweet en huidvet opvangt.',
  facts: [
    {
      title: 'Er groeit meer op dan je ziet',
      text: 'Zweet, huidvet en wat van de vloer meekomt: op een mat die niet echt gereinigd wordt, kunnen bacteriën en schimmels zich ophopen.',
    },
    {
      title: 'Spray is vaak niet meer dan water',
      // Source (not shown on the page, at the user's request): SFU Undergraduate Research Journal,
      // https://sfusurj.journals.publicknowledgeproject.org/index.php/journal/article/download/153/67/1339
      text: 'In een kleine labotest werkte een ‘natuurlijke’ yogamatspray niet beter dan gewoon water.',
    },
    {
      title: 'UV-C pakt aan wat je niet ziet',
      text: 'UV-C-licht maakt bacteriën en virussen onschadelijk door hun erfelijk materiaal te beschadigen. Daarom wordt het ook in ziekenhuizen gebruikt.',
    },
  ],
  spray: 'Spray en doek',
  rows: [
    ['Kanten', 'Vaak alleen de bovenkant', 'Beide kanten in één beurt'],
    ['Grondigheid', 'Hangt af van hoe goed je veegt', 'Twee borstelrollen, elke keer even grondig'],
    ['Behandeling', 'Een vochtig doekje', 'Vier UV-C-lampen in een gesloten kamer'],
    ['Na afloop', 'Een vochtige mat die moet drogen', 'Droog en meteen klaar'],
    ['Je team', 'Sprays en doeken bijvullen', 'Niets: je leden doen het zelf'],
  ],
};

export const SPECS = [
  ['Afmetingen', 'ca. 85 × 61 × 115 cm'],
  ['Matten', 'PVC, TPE en rubber'],
  ['Matbreedte en dikte', 'tot 70 cm, tot 8 mm'],
  ['Reiniging', '2 borstelrollen, 4 UV-C-lampen'],
  ['Stroom', 'gewoon 230 V-stopcontact'],
  ['Verbinding', 'wifi of 4G'],
];

export const FAQ = [
  { q: 'Is UV-C veilig?', a: 'Ja. Het UV-C-licht werkt alleen in een volledig gesloten kamer en schakelt uit zodra de machine geopend wordt. Niemand wordt eraan blootgesteld.' },
  { q: 'Welke matten passen erin?', a: 'De meeste gangbare matten in PVC, TPE en rubber, tot 70 cm breed en 8 mm dik.' },
  { q: 'Wordt de mat nat?', a: 'Nee. Het hele proces is volledig droog.' },
  { q: 'Wat heeft mijn studio nodig?', a: 'Een beetje vloerruimte, een gewoon 230 V-stopcontact en wifi of 4G.' },
  { q: 'Wie doet het onderhoud?', a: 'Dat doen wij. Je hebt een Belgisch aanspreekpunt voor installatie, onderhoud en support.' },
];

// Closing section: a waiting list while the machine is still in development.
export const WAITLIST = {
  title: 'Schrijf je in voor de wachtlijst.',
  text: 'We zijn nog in ontwikkeling. Zodra de machine volledig op punt staat, krijg jij als eerste de kans op een uitgebreide demonstratie.',
  action: 'Zet me op de wachtlijst',
  subject: 'Wachtlijst',
};

// ---------------------------------------------------------------------------
// Product page (/product/). A separate page next to the main site: the machine
// shown as a measured drawing, with the waiting list in the first screen.
// Same claim rules as above: no figures about the machine's own results.
export const PRODUCT = {
  title: 'Elke mat schoon, na elke les.',
  lead: 'Je leden reinigen hun mat zelf: droog, met borstels en UV-C.',
  // Front view. Real outer dimensions; the depth is named in the caption.
  front: {
    width: 'ca. 85 cm',
    height: 'ca. 115 cm',
    caption: 'Vooraanzicht. 61 cm diep, past op een gewoon stopcontact.',
    alt: 'De StudioMat-machine van voren, in een lege, zonnige yogastudio.',
  },
  use: {
    title: 'Inschuiven na de les. Opgerold weer mee.',
    text: 'Je leden doen het zelf, in ongeveer 40 seconden. Je team hoeft niets bij te vullen of af te vegen.',
  },
  inside: {
    title: 'Twee borstels, vier UV-C-lampen, geen druppel water.',
    lead: 'Scroll mee: zo gaat een mat erdoorheen.',
  },
  // The product page's scroll animation. Step 4 carries the facts about the lamps:
  // general UV-C facts only, no figures about this machine's own results.
  steps: [
    { title: 'Betalen', text: 'Je lid betaalt contactloos aan de machine, met bankkaart, Apple Pay of Google Pay.' },
    { title: 'Inschuiven', text: 'De mat gaat rechtop in de opening bovenaan en wordt naar binnen getrokken.' },
    { title: 'Borstelen', text: 'Twee zachte borstelrollen reinigen beide kanten van de mat tegelijk.' },
    { title: 'UV-C-licht', text: 'Vier UV-C-lampen belichten beide kanten in een volledig gesloten kamer. Het licht beschadigt het erfelijk materiaal van bacteriën en virussen, zodat ze onschadelijk worden. Gaat de machine open, dan gaan de lampen meteen uit.' },
    { title: 'Opgerold klaar', text: 'De mat komt droog en opgerold uit de bak onderaan, klaar voor de volgende les.' },
  ],
  fit: {
    title: 'Past naast je balie.',
    text: 'Een beetje vloer, een stopcontact en wifi. Wij leveren, installeren en onderhouden.',
    alt: 'De machine naast de balie van een lichte pilatesstudio, met reformers bij het raam.',
  },
  specs: [
    ['Afmetingen', 'ca. 85 × 61 × 115 cm'],
    ['Matten', 'PVC, TPE en rubber, tot 70 cm breed en 8 mm dik'],
    ['Reiniging', '2 borstelrollen en 4 UV-C-lampen, volledig droog'],
    ['Duur', 'ongeveer 40 seconden per mat'],
    ['Aansluiting', '230 V, wifi of 4G'],
    ['Betalen', 'contactloos aan de machine'],
  ],
  questions: 'Vragen van studio’s',
  close: {
    title: 'Wees er als eerste bij.',
    text: 'We plaatsen de eerste machines in Vlaanderen. Op de wachtlijst krijg je als eerste een demonstratie in je eigen studio.',
  },
};

// The waiting-list form. Posts to VITE_WAITLIST_ENDPOINT (e.g. a Formspree
// form URL) when it is set; without it the form opens a filled-in e-mail.
export const WAITLIST_FORM = {
  title: 'Wachtlijst',
  note: 'Vrijblijvend. We nemen zelf contact op.',
  action: 'Zet me op de wachtlijst',
  busy: 'Even geduld…',
  fields: {
    name: 'Je naam',
    studio: 'Naam van je studio',
    city: 'Gemeente',
    email: 'E-mailadres',
  },
  errors: {
    studio: 'Vul de naam van je studio in.',
    email: 'Dit e-mailadres lijkt onvolledig. Schrijf het als naam@voorbeeld.be.',
  },
  sent: 'Bedankt. Je staat op de wachtlijst; we mailen je op ',
  mail: 'Je mailprogramma opent met je gegevens erin. Verstuur die mail om je in te schrijven.',
  failed: 'Dat lukte niet. Probeer het zo meteen opnieuw, of mail ons rechtstreeks.',
};
