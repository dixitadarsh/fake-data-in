import { pick } from './names.js';

const COMPANY_PREFIXES = [
'Shree','Sri','Jai','Bharat','Hindustan','National','Global','Prime',
'Apex','Pioneer','Sterling','Reliable','Sunrise','Everest','Summit',
'Royal','Modern','Future','Dynamic','Supreme','Classic','Elite','Urban',
'Smart','NextGen','True','Rapid','Super','Mega','Om','Sai','Shiv',
'Ganesh','Krishna','Radhe','Balaji','Maa','Durga','Laxmi','Shakti',
'Green','Blue','Red','Golden','Silver','Platinum','Crystal','Bright',
'United','Alliance','Unity','Vision','Mission','Power','Energy',
'Vertex','Nimbus','Orbit','Skyline','Zenith','Nova','Fusion',
'Matrix','Logic','Core','Quantum','Pixel','Code','Byte','Data',
'Alpha','Beta','Gamma','Delta','Sigma','Omega','Veda','Artha',
'Karma','Dharma','Satya','Yug','Nexus','Bridge','Edge','Peak',
'Velocity','Sprint','Turbo','Drive','Path','Route','Track',
'Trust','Secure','Shield','Guard','Care','Wellness','Health',
'Agro','Farm','Fresh','Pure','Eco','Nature','Organic'
];

const COMPANY_NAMES = [
'Technologies','Solutions','Enterprises','Industries','Traders','Constructions',
'Consultants','Services','Systems','Innovations','Ventures','Associates',
'Exports','Imports','Holdings','Group','Agency','Works','Builders',
'Corporation','Network','Labs','Studio','Hub','Center','World',
'Partners','Logistics','Infra','Developers','Creations','Designs',
'Digital','Media','Foods','Beverages','Mart','Store','Bazaar',
'Marketplace','Supply','Chain','Resources','Manufacturers','Fabricators',
'Producers','Distributors','Retailers','Wholesalers','Analytics',
'Research','Advisory','Capital','Investments','Finance','Marketing',
'Advertising','Branding','Printing','Packaging','Energy','Power',
'Automation','Robotics','AI','Cloud','Data','Cyber','Security',
'Healthcare','Pharma','Biotech','Diagnostics','Education','Academy',
'Institute','Training','Coaching','Realty','Properties','Spaces',
'Homes','Residency','Hospitality','Hotels','Resorts','Tours',
'Travel','Mobility','Transport','Courier','Shipping','Warehousing'
];

const COMPANY_SUFFIXES = [
'Pvt Ltd','Ltd','LLP','& Co','Inc','Corp',
'Private Limited','Limited','LLC','Group Ltd','India Pvt Ltd',
'Global Ltd','International Pvt Ltd','Enterprises Pvt Ltd',
'Solutions Pvt Ltd','Technologies Pvt Ltd','Industries Ltd',
'Holdings Pvt Ltd','Ventures Pvt Ltd','Associates LLP',
'Consultants Pvt Ltd','Services Pvt Ltd','Systems Pvt Ltd',
'Innovations Pvt Ltd','Developers Pvt Ltd','Builders Pvt Ltd',
'Infra Pvt Ltd','Logistics Pvt Ltd','Retail Pvt Ltd',
'Marketing Pvt Ltd','Finance Pvt Ltd','Capital Pvt Ltd',
'Advisory Pvt Ltd','Digital Pvt Ltd','Media Pvt Ltd',
'Foods Pvt Ltd','Healthcare Pvt Ltd','Pharma Pvt Ltd',
'Energy Pvt Ltd','Power Pvt Ltd','Automation Pvt Ltd',
'AI Pvt Ltd','Cloud Pvt Ltd','Data Pvt Ltd','Security Pvt Ltd',
'Education Pvt Ltd','Realty Pvt Ltd','Hospitality Pvt Ltd',
'Travel Pvt Ltd','Transport Pvt Ltd','Shipping Pvt Ltd'
];

const DESIGNATIONS = [
'Software Engineer','Senior Software Engineer','Tech Lead','Engineering Manager',
'Full Stack Developer','Backend Developer','Frontend Developer','DevOps Engineer',
'Data Engineer','ML Engineer','Product Manager','QA Engineer','UI/UX Designer',
'Mobile Developer','Android Developer','iOS Developer','Cloud Engineer',
'Cybersecurity Engineer','AI Engineer','Blockchain Developer',
'Business Development Manager','Sales Manager','Marketing Manager',
'Account Manager','Operations Manager','HR Manager','Finance Manager',
'General Manager','Director','VP of Engineering','CTO','CEO','COO','CFO',
'Team Lead','Project Manager','Scrum Master','Business Analyst',
'Relationship Manager','Branch Manager','Assistant Manager',
'Trainee','Associate','Executive','Analyst','Intern',
'Customer Support Executive','Technical Support Engineer',
'Field Sales Executive','Inside Sales Executive',
'Digital Marketing Executive','SEO Specialist','Content Writer',
'Copywriter','Social Media Manager','Performance Marketer',
'Growth Hacker','Brand Manager','PR Manager',
'Supply Chain Manager','Procurement Manager','Warehouse Manager',
'Logistics Executive','Quality Analyst','Quality Manager',
'Production Manager','Plant Manager','Maintenance Engineer',
'Civil Engineer','Mechanical Engineer','Electrical Engineer',
'Architect','Interior Designer','Site Supervisor',
'Doctor','Nurse','Pharmacist','Lab Technician',
'Teacher','Professor','Trainer','Counselor',
'Legal Advisor','Company Secretary','Chartered Accountant'
];

const INDUSTRIES = [
'Information Technology','Banking & Finance','Healthcare','Education','E-Commerce',
'Manufacturing','Real Estate','Hospitality','Logistics','Retail','Pharmaceutical',
'Automobile','Telecom','Media & Entertainment','Agriculture','Construction',
'Insurance','Consulting','FMCG','Textile',
'EdTech','FinTech','HealthTech','AgriTech','PropTech',
'SaaS','AI & Machine Learning','Blockchain','Cybersecurity',
'Cloud Computing','Big Data','IoT','AR/VR',
'Food Processing','Dairy','Fisheries','Poultry',
'Renewable Energy','Solar','Wind Energy','Oil & Gas',
'Mining','Metals','Chemicals','Fertilizers',
'Packaging','Printing','Furniture','Handicrafts',
'Tourism','Event Management','Sports','Fitness',
'Beauty & Wellness','Salon','Spa','Fashion',
'Jewelry','Luxury Goods','Import Export',
'NGO','Government','Defense','Aviation',
'Shipping','Railways','Infrastructure'
];

const INDIAN_COMPANIES = [
'Tata Consultancy Services','Infosys','Wipro','HCL Technologies','Tech Mahindra',
'Mphasis','Mindtree','L&T Infotech','Cognizant','Capgemini India',
'HDFC Bank','ICICI Bank','SBI','Axis Bank','Kotak Mahindra Bank',
'Punjab National Bank','Bank of Baroda','Canara Bank',
'Reliance Industries','Tata Group','Adani Group','Mahindra & Mahindra',
'Bajaj Auto','Hero MotoCorp','Larsen & Toubro',
'Zomato','Swiggy','Ola','Paytm','PhonePe','BYJUS','Unacademy',
'Razorpay','Zepto','Meesho','Nykaa','Groww','CRED',
'Flipkart','Amazon India','Google India','Microsoft India',
'Meta India','Apple India','Netflix India','Uber India',
'Delhivery','Ecom Express','Blue Dart','DTDC',
'Asian Paints','Berger Paints','Pidilite','Havells',
'Voltas','Godrej','Dabur','Patanjali','ITC',
'Britannia','Nestle India','Amul','Mother Dairy',
'Maruti Suzuki','Hyundai India','Tata Motors','Ashok Leyland',
'Indigo','Air India','SpiceJet','Vistara',
'OYO','MakeMyTrip','Cleartrip','Yatra',
'PolicyBazaar','Paisabazaar','Acko','Digit Insurance',
'Urban Company','NoBroker','MagicBricks','99acres'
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
