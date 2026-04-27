import { pick } from './names.js';

const COMPANY_PREFIXES = [
  'Shree','Sri','Jai','Bharat','Hindustan','National','Global','Prime',
  'Apex','Pioneer','Sterling','Reliable','Sunrise','Everest','Summit',
];

const COMPANY_NAMES = [
  'Technologies','Solutions','Enterprises','Industries','Traders','Constructions',
  'Consultants','Services','Systems','Innovations','Ventures','Associates',
  'Exports','Imports','Holdings','Group','Agency','Works','Builders',
];

const COMPANY_SUFFIXES = ['Pvt Ltd','Ltd','LLP','& Co','Inc','Corp'];

const DESIGNATIONS = [
  // Tech
  'Software Engineer','Senior Software Engineer','Tech Lead','Engineering Manager',
  'Full Stack Developer','Backend Developer','Frontend Developer','DevOps Engineer',
  'Data Engineer','ML Engineer','Product Manager','QA Engineer','UI/UX Designer',
  // Business
  'Business Development Manager','Sales Manager','Marketing Manager',
  'Account Manager','Operations Manager','HR Manager','Finance Manager',
  'General Manager','Director','VP of Engineering','CTO','CEO','COO','CFO',
  // Mid-level
  'Team Lead','Project Manager','Scrum Master','Business Analyst',
  'Relationship Manager','Branch Manager','Assistant Manager',
  // Entry level
  'Trainee','Associate','Executive','Analyst','Intern',
];

const INDUSTRIES = [
  'Information Technology','Banking & Finance','Healthcare','Education','E-Commerce',
  'Manufacturing','Real Estate','Hospitality','Logistics','Retail','Pharmaceutical',
  'Automobile','Telecom','Media & Entertainment','Agriculture','Construction',
  'Insurance','Consulting','FMCG','Textile',
];

const INDIAN_COMPANIES = [
  // IT
  'Tata Consultancy Services','Infosys','Wipro','HCL Technologies','Tech Mahindra',
  'Mphasis','Mindtree','L&T Infotech','Cognizant','Capgemini India',
  // Banks
  'HDFC Bank','ICICI Bank','SBI','Axis Bank','Kotak Mahindra Bank',
  'Punjab National Bank','Bank of Baroda','Canara Bank',
  // Conglomerates
  'Reliance Industries','Tata Group','Adani Group','Mahindra & Mahindra',
  'Bajaj Auto','Hero MotoCorp','Larsen & Toubro',
  // Startups / New age
  'Zomato','Swiggy','Ola','Paytm','PhonePe','BYJU\'S','Unacademy',
  'Razorpay','Zepto','Meesho','Nykaa','Groww','CRED',
];

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export function companyName(options = {}) {
  if (options.real) return pick(INDIAN_COMPANIES);
  const prefix  = Math.random() < 0.4 ? pick(COMPANY_PREFIXES) + ' ' : '';
  const name    = pick(COMPANY_NAMES);
  const suffix  = pick(COMPANY_SUFFIXES);
  return `${prefix}${name} ${suffix}`;
}

export function designation() { return pick(DESIGNATIONS); }
export function industry()    { return pick(INDUSTRIES); }

export function salary(options = {}) {
  const min = options.min || 300000;
  const max = options.max || 3000000;
  const raw = randInt(min / 1000, max / 1000) * 1000;
  if (options.formatted) {
    if (raw >= 100000) {
      const lakhs = (raw / 100000).toFixed(1);
      return `₹${lakhs} LPA`;
    }
    return `₹${raw.toLocaleString('en-IN')}`;
  }
  return raw;
}

export function employeeId() {
  const prefix = pick(['EMP','EID','TCS','INF','HCL','UID']);
  const num    = String(randInt(1000, 99999)).padStart(5, '0');
  return `${prefix}${num}`;
}

export { INDIAN_COMPANIES, DESIGNATIONS };
