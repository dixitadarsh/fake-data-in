import { firstName, lastName, fullName }  from './names.js';
import { phone, email, upiId, username, website } from './contact.js';
import { address, city, state, country, zipCode } from './location.js';
import { pan, aadhaar, voterId }          from './documents.js';
import { designation, companyName, salary, employeeId } from './business.js';
import { dateOfBirth, age, gender, uuid } from './misc.js';

export function person(options = {}) {
  const locale = options.locale || 'in';
  const g      = options.gender || (Math.random() < 0.5 ? 'male' : 'female');
  const fName  = firstName(g, locale);
  const lName  = lastName(locale);
  const name   = locale === 'jp' ? `${lName} ${fName}` : `${fName} ${lName}`;

  const base = {
    id:        uuid(),
    name,
    firstName: fName,
    lastName:  lName,
    gender:    g === 'male' ? 'Male' : 'Female',
    age:       age(),
    dob:       dateOfBirth({ format: 'YYYY-MM-DD' }),
    email:     email(name, locale),
    phone:     phone(locale),
    address:   address(locale),
    city:      city(locale),
    state:     state(locale),
    country:   country(locale),
    zipCode:   zipCode(locale),
    username:  username(name, locale),
  };

  // India-specific documents
  if (locale === 'in' && options.withDocuments !== false) {
    base.pan     = pan();
    base.aadhaar = aadhaar({ masked: true });
    base.voterId = voterId();
    base.upi     = upiId(name);
  }

  if (options.withWork) {
    base.company     = companyName();
    base.designation = designation();
    base.employeeId  = employeeId();
    base.salary      = salary({ formatted: true });
    base.website     = website(locale);
  }

  return base;
}

export function persons(count = 10, options = {}) {
  return Array.from({ length: count }, () => person(options));
}
