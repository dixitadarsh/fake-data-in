import { pick } from './names.js';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randChar = str => str[Math.floor(Math.random() * str.length)];
const randN = (len, chars) => Array.from({ length: len }, () => randChar(chars)).join('');

// ── PAN ───────────────────────────────────────────────────────────────────────
// Format: AAAAA9999A (5 letters, 4 digits, 1 letter)
// 4th char = taxpayer type: P=individual, C=company, H=HUF, F=firm, T=trust
const PAN_TYPES = { individual: 'P', company: 'C', huf: 'H', firm: 'F', trust: 'T' };

export function pan(type = 'individual') {
  const fourth  = PAN_TYPES[type] || 'P';
  const first3  = randN(3, UPPER);
  const fifth   = randChar(UPPER);
  const nums    = randN(4, DIGITS);
  const last    = randChar(UPPER);
  return `${first3}${fourth}${fifth}${nums}${last}`;
}

// ── AADHAAR ────────────────────────────────────────────────────────────────────
// 12 digits, first digit never 0 or 1
export function aadhaar(options = {}) {
  const first = randInt(2, 9);
  const rest  = Array.from({ length: 11 }, () => randInt(0, 9)).join('');
  const raw   = `${first}${rest}`;
  if (options.masked)    return `XXXX-XXXX-${raw.slice(8)}`;
  if (options.dashes)    return `${raw.slice(0,4)}-${raw.slice(4,8)}-${raw.slice(8)}`;
  if (options.spaced)    return `${raw.slice(0,4)} ${raw.slice(4,8)} ${raw.slice(8)}`;
  return raw;
}

// ── GST ─────────────────────────────────────────────────────────────────────
// Format: 2 digits state code + PAN + 1 digit + Z + check char
const GST_STATE_CODES = [
  '01','02','03','04','05','06','07','08','09','10',
  '11','12','13','14','15','16','17','18','19','20',
  '21','22','23','24','27','29','30','32','33','34','36','37',
];

export function gst() {
  const stateCode = pick(GST_STATE_CODES);
  const panPart   = pan('company');
  const entity    = String(randInt(1, 9));
  const checkChar = randChar(UPPER + DIGITS);
  return `${stateCode}${panPart}${entity}Z${checkChar}`;
}

// ── IFSC ─────────────────────────────────────────────────────────────────────
// Format: 4 letters (bank) + 0 + 6 alphanumeric (branch)
const BANK_CODES = [
  'HDFC','ICIC','SBIN','AXIS','KKBK','UTIB','PUNB','CNRB','BARB',
  'UBIN','INDB','IOBA','BKID','ANDB','ALLA','CORP','IDBI','SIBL',
];

export function ifsc() {
  const bank   = pick(BANK_CODES);
  const branch = randN(6, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
  return `${bank}0${branch}`;
}

// ── VEHICLE NUMBER ────────────────────────────────────────────────────────────
// Format: UP32 AB 1234 (state + district + letters + digits)
const STATE_RTO = [
  'UP','DL','MH','KA','TN','GJ','RJ','WB','PB','HR',
  'MP','AP','TS','KL','BR','AS','OD','JH','UK','HP',
];

export function vehicleNumber() {
  const state    = pick(STATE_RTO);
  const district = String(randInt(1, 99)).padStart(2, '0');
  const letters  = randN(2, UPPER);
  const digits   = String(randInt(1000, 9999));
  return `${state}${district} ${letters} ${digits}`;
}

// ── PASSPORT ─────────────────────────────────────────────────────────────────
// Format: A1234567 (1 letter + 7 digits)
export function passport() {
  return `${randChar(UPPER)}${randN(7, DIGITS)}`;
}

// ── VOTER ID ─────────────────────────────────────────────────────────────────
// Format: ABC1234567 (3 letters + 7 digits)
export function voterId() {
  return `${randN(3, UPPER)}${randN(7, DIGITS)}`;
}

// ── ACCOUNT NUMBER ────────────────────────────────────────────────────────────
// 9-18 digits
export function bankAccountNumber() {
  const len = randInt(9, 18);
  return Array.from({ length: len }, () => randInt(0, 9)).join('');
}
