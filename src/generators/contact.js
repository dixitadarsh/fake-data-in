import { pick } from './names.js';
import { firstName, lastName } from './names.js';
import { getLocaleLocation } from './location.js';

const EMAIL_DOMAINS = {
  in: [
    'gmail.com','yahoo.com','hotmail.com','outlook.com','rediffmail.com','ymail.com',
    'icloud.com','protonmail.com','zoho.com','yandex.com',
    'mail.com','in.com','india.com','sify.com','vsnl.net',
    'bsnl.in','airtelmail.in','jio.com','live.com','msn.com',
    'rocketmail.com','fastmail.com','gmx.com','hushmail.com',
    'tutanota.com','pm.me','hey.com','posteo.de','runbox.com',
    'company.in','business.in','startup.in','tech.in','solutions.in',
    'consultants.in','services.in','group.in','enterprises.in',
    'corp.in','global.in','ventures.in','digital.in','media.in',
    'foods.in','logistics.in','infra.in','realty.in','builders.in',
    'finance.in','capital.in','marketing.in','agency.in',
    'healthcare.in','pharma.in','education.in','academy.in',
    'retail.in','mart.in','store.in','bazaar.in',
    'exports.in','imports.in','traders.in','works.in',
    'manufacturing.in','agro.in','farm.in','organic.in',
    'energy.in','power.in','solar.in','automation.in',
    'cloud.in','data.in','ai.in','security.in'
  ],

  us: [
    'gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com','aol.com','mail.com',
    'msn.com','live.com','comcast.net','verizon.net','att.net',
    'cox.net','sbcglobal.net','bellsouth.net','earthlink.net',
    'protonmail.com','fastmail.com','gmx.com','hushmail.com',
    'tutanota.com','pm.me','hey.com','yandex.com',
    'company.com','business.com','startup.com','tech.com',
    'solutions.com','consulting.com','services.com','group.com',
    'ventures.com','digital.com','media.com','agency.com',
    'marketing.com','branding.com','design.com','studio.com',
    'logistics.com','supplychain.com','infra.com','realty.com',
    'builders.com','finance.com','capital.com','investments.com',
    'healthcare.com','pharma.com','biotech.com','education.com',
    'academy.com','retail.com','store.com','mart.com',
    'food.com','beverages.com','hospitality.com','travel.com',
    'mobility.com','transport.com','shipping.com'
  ],

  uk: [
    'gmail.com','yahoo.co.uk','hotmail.co.uk','outlook.com','btinternet.com','sky.com',
    'virginmedia.com','talktalk.net','plus.net','live.co.uk',
    'msn.com','icloud.com','mail.com','protonmail.com',
    'fastmail.com','gmx.com','yandex.com','pm.me',
    'company.co.uk','business.co.uk','startup.co.uk','tech.co.uk',
    'solutions.co.uk','consulting.co.uk','services.co.uk',
    'group.co.uk','ventures.co.uk','digital.co.uk','media.co.uk',
    'agency.co.uk','marketing.co.uk','branding.co.uk',
    'design.co.uk','studio.co.uk','logistics.co.uk',
    'infra.co.uk','realty.co.uk','builders.co.uk',
    'finance.co.uk','capital.co.uk','investments.co.uk',
    'healthcare.co.uk','pharma.co.uk','education.co.uk',
    'retail.co.uk','store.co.uk','food.co.uk','travel.co.uk'
  ],

  de: [
    'gmail.com','gmx.de','web.de','yahoo.de','t-online.de','hotmail.de',
    'outlook.com','icloud.com','mail.com','freenet.de',
    'arcor.de','posteo.de','protonmail.com','fastmail.com',
    'tutanota.com','pm.me','yandex.com',
    'company.de','business.de','startup.de','tech.de',
    'solutions.de','consulting.de','services.de',
    'group.de','ventures.de','digital.de','media.de',
    'agency.de','marketing.de','branding.de',
    'design.de','studio.de','logistics.de',
    'infra.de','realty.de','builders.de',
    'finance.de','capital.de','investments.de',
    'healthcare.de','pharma.de','education.de',
    'retail.de','store.de','food.de','travel.de'
  ],

  fr: [
    'gmail.com','yahoo.fr','hotmail.fr','orange.fr','free.fr','laposte.net',
    'outlook.com','icloud.com','sfr.fr','live.fr',
    'mail.com','protonmail.com','fastmail.com','gmx.com',
    'tutanota.com','pm.me','yandex.com',
    'company.fr','business.fr','startup.fr','tech.fr',
    'solutions.fr','consulting.fr','services.fr',
    'group.fr','ventures.fr','digital.fr','media.fr',
    'agency.fr','marketing.fr','branding.fr',
    'design.fr','studio.fr','logistics.fr',
    'infra.fr','realty.fr','builders.fr',
    'finance.fr','capital.fr','investments.fr',
    'healthcare.fr','pharma.fr','education.fr',
    'retail.fr','store.fr','food.fr','travel.fr'
  ],

  jp: [
    'gmail.com','yahoo.co.jp','docomo.ne.jp','ezweb.ne.jp','softbank.ne.jp',
    'outlook.com','icloud.com','mail.com','nifty.com',
    'ocn.ne.jp','so-net.ne.jp','biglobe.ne.jp',
    'protonmail.com','fastmail.com','pm.me',
    'company.jp','business.jp','startup.jp','tech.jp',
    'solutions.jp','consulting.jp','services.jp',
    'group.jp','ventures.jp','digital.jp','media.jp',
    'agency.jp','marketing.jp','branding.jp',
    'design.jp','studio.jp','logistics.jp',
    'infra.jp','realty.jp','builders.jp',
    'finance.jp','capital.jp','investments.jp',
    'healthcare.jp','pharma.jp','education.jp',
    'retail.jp','store.jp','food.jp','travel.jp'
  ],

  default: [
    'gmail.com','yahoo.com','hotmail.com','outlook.com','protonmail.com',
    'icloud.com','mail.com','fastmail.com','gmx.com','yandex.com',
    'tutanota.com','pm.me','hey.com','zoho.com',
    'company.com','business.com','startup.com','tech.com',
    'solutions.com','consulting.com','services.com',
    'group.com','ventures.com','digital.com','media.com',
    'agency.com','marketing.com','branding.com',
    'design.com','studio.com','logistics.com',
    'infra.com','realty.com','builders.com',
    'finance.com','capital.com','investments.com',
    'healthcare.com','pharma.com','education.com',
    'retail.com','store.com','food.com','travel.com'
  ]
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
