import { pick } from './names.js';
import { firstName, lastName } from './names.js';
import { getLocaleLocation } from './location.js';

const EMAIL_DOMAINS = {
  in: ['gmail.com','yahoo.com','hotmail.com','outlook.com','rediffmail.com','ymail.com'],
  us: ['gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com','aol.com','mail.com'],
  uk: ['gmail.com','yahoo.co.uk','hotmail.co.uk','outlook.com','btinternet.com','sky.com'],
  de: ['gmail.com','gmx.de','web.de','yahoo.de','t-online.de','hotmail.de'],
  fr: ['gmail.com','yahoo.fr','hotmail.fr','orange.fr','free.fr','laposte.net'],
  jp: ['gmail.com','yahoo.co.jp','docomo.ne.jp','ezweb.ne.jp','softbank.ne.jp'],
  default: ['gmail.com','yahoo.com','hotmail.com','outlook.com','protonmail.com'],
};

const UPI_HANDLES = ['@okaxis','@okhdfcbank','@okicici','@oksbi','@paytm','@ybl','@upi'];

// Phone number formats by locale
const PHONE_FORMATS = {
  in:  () => '+91 ' + pick(['6','7','8','9']) + randN(4,'0123456789') + ' ' + randN(5,'0123456789'),
  us:  () => '+1 (' + randN(3,'0123456789') + ') ' + randN(3,'0123456789') + '-' + randN(4,'0123456789'),
  uk:  () => '+44 7' + randN(3,'0123456789') + ' ' + randN(6,'0123456789'),
  de:  () => '+49 ' + randN(3,'0123456789') + ' ' + randN(7,'0123456789'),
  fr:  () => '+33 ' + pick(['06','07']) + ' ' + randN(8,'0123456789'),
  jp:  () => '+81 ' + pick(['70','80','90']) + '-' + randN(4,'0123456789') + '-' + randN(4,'0123456789'),
  au:  () => '+61 4' + randN(2,'0123456789') + ' ' + randN(3,'0123456789') + ' ' + randN(3,'0123456789'),
  ca:  () => '+1 (' + randN(3,'0123456789') + ') ' + randN(3,'0123456789') + '-' + randN(4,'0123456789'),
  br:  () => '+55 ' + randN(2,'0123456789') + ' ' + pick(['9']) + randN(4,'0123456789') + '-' + randN(4,'0123456789'),
  cn:  () => '+86 1' + pick(['3','5','7','8','9']) + randN(9,'0123456789'),
  default: () => '+1 ' + randN(10,'0123456789'),
};

const randN = (len, chars) => Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export function phone(locale = 'in', options = {}) {
  if (options.safe) return safePhone(locale);
  const fmt = PHONE_FORMATS[locale] || PHONE_FORMATS.default;
  return fmt();
}

export function email(name = null, locale = 'in') {
  const base = name
    ? name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '')
    : `${firstName(null, locale).toLowerCase()}.${lastName(locale).toLowerCase()}`;

  const domains = EMAIL_DOMAINS[locale] || EMAIL_DOMAINS.default;
  const suffix  = Math.random() < 0.35 ? String(randInt(1, 999)) : '';
  const clean   = base.replace(/\.{2,}/g, '.').replace(/\.$/, '');
  return `${clean}${suffix}@${pick(domains)}`;
}

export function upiId(name = null, locale = 'in') {
  // UPI only for Indian locale
  if (locale !== 'in') return null;
  const base   = name
    ? name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '')
    : `${firstName(null, 'in').toLowerCase()}.${lastName('in').toLowerCase()}`;
  const suffix = Math.random() < 0.5 ? String(randInt(1, 9999)) : '';
  return `${base}${suffix}${pick(UPI_HANDLES)}`;
}

export function username(name = null, locale = 'in') {
  const base    = name
    ? name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z_]/g, '')
    : `${firstName(null, locale).toLowerCase()}_${lastName(locale).toLowerCase()}`;
  const suffix  = Math.random() < 0.5 ? String(randInt(1, 999)) : '';
  return `${base}${suffix}`;
}

export function website(locale = 'in') {
  const tlds = { us: '.com', uk: '.co.uk', de: '.de', fr: '.fr', jp: '.co.jp', in: '.in', au: '.com.au', default: '.com' };
  const words = ['tech','digital','solutions','innovations','global','smart','quick','prime','apex'];
  return `https://www.${pick(words)}${pick(['','hub','lab','pro','io'])}${tlds[locale] || tlds.default}`;
}

export function ipv4() {
  const randInt = (a,b) => Math.floor(Math.random()*(b-a+1))+a;
  return [randInt(1,254),randInt(0,255),randInt(0,255),randInt(1,254)].join('.');
}

export function ipv6() {
  return Array.from({ length: 8 }, () => Math.floor(Math.random() * 65536).toString(16).padStart(4,'0')).join(':');
}

export function macAddress() {
  return Array.from({ length: 6 }, () => Math.floor(Math.random()*256).toString(16).padStart(2,'0').toUpperCase()).join(':');
}

// ── Safe phone ranges — clearly unallocated by telecom regulators ─────────────
// These prefixes are structurally valid but NEVER assigned to real users
// India (TRAI): 000x prefix unallocated
// US (FCC): 555-0100 to 555-0199 reserved for fiction
// UK (Ofcom): 07700 900000–999 reserved for drama/fiction
// Others: 0000x prefix universally unallocated
const SAFE_PHONE_FORMATS = {
  in:  () => '+91 000' + randN(2,'0123456789') + ' ' + randN(5,'0123456789'),
  us:  () => '+1 (555) 010' + randN(1,'0123456789') + '-' + randN(4,'0123456789'),
  uk:  () => '+44 7700 9' + randN(5,'0123456789'),
  de:  () => '+49 0000 ' + randN(7,'0123456789'),
  fr:  () => '+33 0000 ' + randN(6,'0123456789'),
  jp:  () => '+81 00-0000-' + randN(4,'0123456789'),
  au:  () => '+61 0000 ' + randN(3,'0123456789') + ' ' + randN(3,'0123456789'),
  ca:  () => '+1 (555) 010' + randN(1,'0123456789') + '-' + randN(4,'0123456789'),
  br:  () => '+55 00 00000-' + randN(4,'0123456789'),
  cn:  () => '+86 1000 0000' + randN(3,'0123456789'),
  default: () => '+00 000 000 ' + randN(4,'0123456789'),
};

export function safePhone(locale = 'in') {
  const fmt = SAFE_PHONE_FORMATS[locale] || SAFE_PHONE_FORMATS.default;
  return fmt();
}
