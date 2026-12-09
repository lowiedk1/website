// All site content in one place. Replace the placeholders when they are known.
// Note: the business model / pricing is deliberately left out for now.
export const BRAND = '[MERKNAAM]';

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

// Why a quick spray is not enough: spray and cloth beside the machine.
// Kept to what the machine does; no lab figures until there is a test report.
export const WHY = {
  title: 'Waarom spray niet genoeg is.',
  text: 'Een mat neemt bij elke les zweet en huidvet op, aan beide kanten. Een snelle spraybeurt pakt dat maar half aan.',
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
