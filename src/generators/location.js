import { pick } from './names.js';

// ── International Location Database ──────────────────────────────────────────

export const LOCATIONS_DB = {
  in: {
    cities: [
      { city:'Lucknow',city_code:'LKO',state:'Uttar Pradesh',country:'India',country_code:'IN',zip_prefix:'226' },
      { city:'Mumbai',city_code:'BOM',state:'Maharashtra',country:'India',country_code:'IN',zip_prefix:'400' },
      { city:'Delhi',city_code:'DEL',state:'Delhi',country:'India',country_code:'IN',zip_prefix:'110' },
      { city:'Bengaluru',city_code:'BLR',state:'Karnataka',country:'India',country_code:'IN',zip_prefix:'560' },
      { city:'Chennai',city_code:'MAA',state:'Tamil Nadu',country:'India',country_code:'IN',zip_prefix:'600' },
      { city:'Hyderabad',city_code:'HYD',state:'Telangana',country:'India',country_code:'IN',zip_prefix:'500' },
      { city:'Kolkata',city_code:'CCU',state:'West Bengal',country:'India',country_code:'IN',zip_prefix:'700' },
      { city:'Pune',city_code:'PNQ',state:'Maharashtra',country:'India',country_code:'IN',zip_prefix:'411' },
      { city:'Ahmedabad',city_code:'AMD',state:'Gujarat',country:'India',country_code:'IN',zip_prefix:'380' },
      { city:'Jaipur',city_code:'JAI',state:'Rajasthan',country:'India',country_code:'IN',zip_prefix:'302' },
      { city:'Noida',city_code:'NOI',state:'Uttar Pradesh',country:'India',country_code:'IN',zip_prefix:'201' },
      { city:'Gurugram',city_code:'GGN',state:'Haryana',country:'India',country_code:'IN',zip_prefix:'122' },
      { city:'Surat',city_code:'STV',state:'Gujarat',country:'India',country_code:'IN',zip_prefix:'395' },
      { city:'Indore',city_code:'IDR',state:'Madhya Pradesh',country:'India',country_code:'IN',zip_prefix:'452' },
      { city:'Bhopal',city_code:'BHO',state:'Madhya Pradesh',country:'India',country_code:'IN',zip_prefix:'462' },
    ],
    street_types: ['Nagar','Colony','Vihar','Road','Marg','Chowk','Sector','Block','Phase','Extension'],
    localities: ['Lajpat','Rajpur','Gandhi','Nehru','Indira','Patel','Shastri','Janakpuri','Civil Lines','Model Town'],
    phone_prefix: '+91',
    zip_digits: 6,
    currency: 'INR', currency_symbol: '₹',
  },
  us: {
    cities: [
      { city:'New York',city_code:'NYC',state:'New York',country:'United States',country_code:'US',zip_prefix:'100' },
      { city:'Los Angeles',city_code:'LAX',state:'California',country:'United States',country_code:'US',zip_prefix:'900' },
      { city:'Chicago',city_code:'CHI',state:'Illinois',country:'United States',country_code:'US',zip_prefix:'606' },
      { city:'Houston',city_code:'HOU',state:'Texas',country:'United States',country_code:'US',zip_prefix:'770' },
      { city:'Phoenix',city_code:'PHX',state:'Arizona',country:'United States',country_code:'US',zip_prefix:'850' },
      { city:'Philadelphia',city_code:'PHL',state:'Pennsylvania',country:'United States',country_code:'US',zip_prefix:'191' },
      { city:'San Antonio',city_code:'SAT',state:'Texas',country:'United States',country_code:'US',zip_prefix:'782' },
      { city:'San Diego',city_code:'SAN',state:'California',country:'United States',country_code:'US',zip_prefix:'921' },
      { city:'Dallas',city_code:'DAL',state:'Texas',country:'United States',country_code:'US',zip_prefix:'752' },
      { city:'San Francisco',city_code:'SFO',state:'California',country:'United States',country_code:'US',zip_prefix:'941' },
    ],
    street_types: ['Street','Avenue','Boulevard','Drive','Road','Lane','Court','Place','Way','Circle'],
    localities: ['Oak','Maple','Cedar','Pine','Elm','Washington','Lincoln','Park','Lake','Highland'],
    phone_prefix: '+1',
    zip_digits: 5,
    currency: 'USD', currency_symbol: '$',
  },
  uk: {
    cities: [
      { city:'London',city_code:'LON',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'EC' },
      { city:'Manchester',city_code:'MAN',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'M' },
      { city:'Birmingham',city_code:'BHX',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'B' },
      { city:'Edinburgh',city_code:'EDI',state:'Scotland',country:'United Kingdom',country_code:'GB',zip_prefix:'EH' },
      { city:'Glasgow',city_code:'GLA',state:'Scotland',country:'United Kingdom',country_code:'GB',zip_prefix:'G' },
      { city:'Leeds',city_code:'LDS',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'LS' },
      { city:'Bristol',city_code:'BRS',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'BS' },
      { city:'Liverpool',city_code:'LPL',state:'England',country:'United Kingdom',country_code:'GB',zip_prefix:'L' },
    ],
    street_types: ['Street','Road','Avenue','Lane','Close','Drive','Way','Grove','Court','Place'],
    localities: ['High','Church','Victoria','King','Queen','Park','Station','Green','Mill','Bridge'],
    phone_prefix: '+44',
    zip_digits: 7,
    currency: 'GBP', currency_symbol: '£',
  },
  de: {
    cities: [
      { city:'Berlin',city_code:'BER',state:'Berlin',country:'Germany',country_code:'DE',zip_prefix:'10' },
      { city:'Munich',city_code:'MUC',state:'Bavaria',country:'Germany',country_code:'DE',zip_prefix:'80' },
      { city:'Hamburg',city_code:'HAM',state:'Hamburg',country:'Germany',country_code:'DE',zip_prefix:'20' },
      { city:'Frankfurt',city_code:'FRA',state:'Hesse',country:'Germany',country_code:'DE',zip_prefix:'60' },
      { city:'Cologne',city_code:'CGN',state:'North Rhine-Westphalia',country:'Germany',country_code:'DE',zip_prefix:'50' },
      { city:'Stuttgart',city_code:'STR',state:'Baden-Württemberg',country:'Germany',country_code:'DE',zip_prefix:'70' },
    ],
    street_types: ['Straße','Weg','Allee','Platz','Gasse','Ring','Damm'],
    localities: ['Haupt','Bahnhof','Kirch','Schul','Berg','Feld','Garten'],
    phone_prefix: '+49',
    zip_digits: 5,
    currency: 'EUR', currency_symbol: '€',
  },
  fr: {
    cities: [
      { city:'Paris',city_code:'CDG',state:'Île-de-France',country:'France',country_code:'FR',zip_prefix:'75' },
      { city:'Marseille',city_code:'MRS',state:'Provence',country:'France',country_code:'FR',zip_prefix:'13' },
      { city:'Lyon',city_code:'LYS',state:'Auvergne-Rhône-Alpes',country:'France',country_code:'FR',zip_prefix:'69' },
      { city:'Toulouse',city_code:'TLS',state:'Occitanie',country:'France',country_code:'FR',zip_prefix:'31' },
      { city:'Nice',city_code:'NCE',state:"Provence-Alpes-Côte d'Azur",country:'France',country_code:'FR',zip_prefix:'06' },
    ],
    street_types: ['Rue','Avenue','Boulevard','Place','Impasse','Allée','Voie'],
    localities: ['Saint','Grand','Beau','Mont','Val','Port','Bois'],
    phone_prefix: '+33',
    zip_digits: 5,
    currency: 'EUR', currency_symbol: '€',
  },
  jp: {
    cities: [
      { city:'Tokyo',city_code:'TYO',state:'Tokyo',country:'Japan',country_code:'JP',zip_prefix:'100' },
      { city:'Osaka',city_code:'OSA',state:'Osaka',country:'Japan',country_code:'JP',zip_prefix:'530' },
      { city:'Kyoto',city_code:'KIX',state:'Kyoto',country:'Japan',country_code:'JP',zip_prefix:'600' },
      { city:'Yokohama',city_code:'YOK',state:'Kanagawa',country:'Japan',country_code:'JP',zip_prefix:'220' },
      { city:'Sapporo',city_code:'CTS',state:'Hokkaido',country:'Japan',country_code:'JP',zip_prefix:'060' },
    ],
    street_types: ['丁目','番地','号'],
    localities: ['中央','北','南','東','西','上','下'],
    phone_prefix: '+81',
    zip_digits: 7,
    currency: 'JPY', currency_symbol: '¥',
  },
  au: {
    cities: [
      { city:'Sydney',city_code:'SYD',state:'New South Wales',country:'Australia',country_code:'AU',zip_prefix:'2' },
      { city:'Melbourne',city_code:'MEL',state:'Victoria',country:'Australia',country_code:'AU',zip_prefix:'3' },
      { city:'Brisbane',city_code:'BNE',state:'Queensland',country:'Australia',country_code:'AU',zip_prefix:'4' },
      { city:'Perth',city_code:'PER',state:'Western Australia',country:'Australia',country_code:'AU',zip_prefix:'6' },
      { city:'Adelaide',city_code:'ADL',state:'South Australia',country:'Australia',country_code:'AU',zip_prefix:'5' },
    ],
    street_types: ['Street','Road','Avenue','Drive','Court','Place','Crescent','Boulevard','Lane','Way'],
    localities: ['Victoria','George','King','Queen','Elizabeth','Park','North','South','East','West'],
    phone_prefix: '+61',
    zip_digits: 4,
    currency: 'AUD', currency_symbol: 'A$',
  },
  ca: {
    cities: [
      { city:'Toronto',city_code:'YYZ',state:'Ontario',country:'Canada',country_code:'CA',zip_prefix:'M' },
      { city:'Vancouver',city_code:'YVR',state:'British Columbia',country:'Canada',country_code:'CA',zip_prefix:'V' },
      { city:'Montreal',city_code:'YUL',state:'Quebec',country:'Canada',country_code:'CA',zip_prefix:'H' },
      { city:'Calgary',city_code:'YYC',state:'Alberta',country:'Canada',country_code:'CA',zip_prefix:'T' },
      { city:'Ottawa',city_code:'YOW',state:'Ontario',country:'Canada',country_code:'CA',zip_prefix:'K' },
    ],
    street_types: ['Street','Avenue','Boulevard','Drive','Road','Lane','Court','Crescent','Way'],
    localities: ['King','Queen','Main','Bay','College','Bloor','Yonge','Dundas'],
    phone_prefix: '+1',
    zip_digits: 6,
    currency: 'CAD', currency_symbol: 'C$',
  },
};

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pad = (n, len) => String(n).padStart(len, '0');

export function getLocaleLocation(locale = 'in') {
  return LOCATIONS_DB[locale] || LOCATIONS_DB['in'];
}

export function city(locale = 'in') {
  return pick(getLocaleLocation(locale).cities).city;
}

export function state(locale = 'in') {
  return pick(getLocaleLocation(locale).cities).state;
}

export function country(locale = 'in') {
  return pick(getLocaleLocation(locale).cities).country;
}

export function cityWithState(locale = 'in') {
  const loc = pick(getLocaleLocation(locale).cities);
  return { city: loc.city, state: loc.state, country: loc.country, countryCode: loc.country_code };
}

export function zipCode(locale = 'in') {
  const db    = getLocaleLocation(locale);
  const loc   = pick(db.cities);
  const extra = randInt(0, Math.pow(10, db.zip_digits - loc.zip_prefix.length) - 1);
  return `${loc.zip_prefix}${pad(extra, db.zip_digits - loc.zip_prefix.length)}`;
}

export function pincode(locale = 'in') { return zipCode(locale); }

export function address(locale = 'in') {
  const db  = getLocaleLocation(locale);
  const loc = pick(db.cities);
  const num = randInt(1, 999);
  const street = pick(db.localities) + ' ' + pick(db.street_types);
  const zip = zipCode(locale);
  return `${num} ${street}, ${loc.city}, ${loc.state} ${zip}, ${loc.country}`;
}

export function timezone() {
  const zones = [
    'America/New_York','America/Los_Angeles','America/Chicago','America/Toronto',
    'Europe/London','Europe/Paris','Europe/Berlin','Europe/Rome',
    'Asia/Kolkata','Asia/Tokyo','Asia/Shanghai','Asia/Dubai','Asia/Singapore',
    'Australia/Sydney','Australia/Melbourne','Pacific/Auckland',
    'America/Sao_Paulo','Africa/Lagos','Africa/Johannesburg',
  ];
  return pick(zones);
}

export function currencyCode(locale = 'in') {
  return getLocaleLocation(locale).currency || 'USD';
}

export function currencySymbol(locale = 'in') {
  return getLocaleLocation(locale).currency_symbol || '$';
}


