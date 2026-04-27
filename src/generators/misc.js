import { pick } from './names.js';
import { getLocaleLocation } from './location.js';

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// ── DATES ─────────────────────────────────────────────────────────────────────
export function dateOfBirth(options = {}) {
  const age  = randInt(options.minAge || 18, options.maxAge || 65);
  const year = new Date().getFullYear() - age;
  const d    = new Date(year, randInt(0,11), randInt(1,28));
  if (options.format === 'DD/MM/YYYY') return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
  if (options.format === 'MM/DD/YYYY') return `${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}/${d.getFullYear()}`;
  if (options.format === 'YYYY-MM-DD') return d.toISOString().split('T')[0];
  if (options.format === 'ISO')        return d.toISOString();
  return d;
}

export function age(options = {})         { return randInt(options.min || 18, options.max || 65); }
export function pastDate(daysAgo = 365)   { const d = new Date(); d.setDate(d.getDate()-randInt(1,daysAgo)); return d; }
export function futureDate(daysAhead=365) { const d = new Date(); d.setDate(d.getDate()+randInt(1,daysAhead)); return d; }

export function recentDate(options = {}) {
  const days = options.days || 30;
  return pastDate(days);
}

// ── MONEY ─────────────────────────────────────────────────────────────────────
export function amount(options = {}) {
  const min = options.min || 100;
  const max = options.max || 100000;
  const raw = randInt(min, max);
  if (options.formatted) {
    const sym = options.symbol || '$';
    return `${sym}${raw.toLocaleString()}`;
  }
  return raw;
}

export function price(options = {}) {
  const base  = randInt(options.min || 9, options.max || 9999);
  const p     = Math.floor(base / 10) * 10 - 1;
  if (options.formatted) {
    const sym = options.symbol || '$';
    return `${sym}${Math.max(p, 0.99)}`;
  }
  return Math.max(p, 0);
}

// ── IDs & TOKENS ──────────────────────────────────────────────────────────────
export function otp(length = 6)    { return Array.from({length},()=>randInt(0,9)).join(''); }
export function pin(length = 4)    { return Array.from({length},()=>randInt(0,9)).join(''); }

export function token(length = 32) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({length},()=>chars[Math.floor(Math.random()*chars.length)]).join('');
}

export function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random()*16|0;
    return (c==='x'?r:(r&0x3|0x8)).toString(16);
  });
}

export function cuid() {
  return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2,9);
}

export function objectId() {
  const ts  = Math.floor(Date.now()/1000).toString(16).padStart(8,'0');
  const mid = Array.from({length:10},()=>Math.floor(Math.random()*16).toString(16)).join('');
  return ts + mid;
}

// ── MISC ──────────────────────────────────────────────────────────────────────
export function gender(options = {}) {
  if (options.binary === false) return pick(['Male','Female','Non-binary','Prefer not to say']);
  return Math.random() < 0.5 ? 'Male' : 'Female';
}

export function boolean()                 { return Math.random() < 0.5; }
export function number(min=0, max=100)   { return randInt(min, max); }
export function float(min=0, max=100, decimals=2) { return parseFloat((Math.random()*(max-min)+min).toFixed(decimals)); }
export function oneOf(arr)                { return pick(arr); }
export function manyOf(arr, count=3)      { return [...arr].sort(()=>Math.random()-0.5).slice(0,Math.min(count,arr.length)); }

export function color(options = {}) {
  if (options.format === 'hex') {
    return '#' + Array.from({length:6},()=>Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
  }
  const colors = ['Red','Blue','Green','Yellow','Purple','Orange','Pink','Cyan','Teal','Indigo','Lime','Amber'];
  return pick(colors);
}

export function word() {
  const words = ['fast','bright','smart','clean','bold','fresh','sharp','quick','calm','swift','clear','deep'];
  return pick(words);
}

export function sentence(wordCount = 8) {
  const words = ['the','quick','brown','fox','jumps','over','lazy','dog','data','system','module','service','api','user','record','value','result','process'];
  const sentence = Array.from({length: wordCount}, () => pick(words)).join(' ');
  return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
}

export function lorem(sentences = 3) {
  return Array.from({length: sentences}, () => sentence(randInt(6,12))).join(' ');
}

export function url(options = {}) {
  const protocol = options.https !== false ? 'https' : 'http';
  const words    = ['api','app','dashboard','portal','admin','store','shop','blog','docs','cdn'];
  const tlds     = ['.com','.io','.net','.org','.dev','.app'];
  return `${protocol}://www.${pick(words)}${pick(tlds)}`;
}

export function slug() {
  const words = ['hello','world','dark','mode','fast','api','clean','code','fresh','data'];
  return [pick(words), pick(words), String(randInt(100,9999))].join('-');
}

export function hashtag() {
  const tags = ['tech','design','javascript','nodejs','api','developer','coding','startup','innovation','digital'];
  return '#' + pick(tags);
}
