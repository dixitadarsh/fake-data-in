import { firstName, lastName, fullName, maleName, femaleName, SUPPORTED_LOCALES } from './generators/names.js';
import { phone, safePhone, email, upiId, username, website, ipv4, ipv6, macAddress }         from './generators/contact.js';
import { city, state, country, address, zipCode, pincode, cityWithState, timezone, currencyCode, currencySymbol } from './generators/location.js';
import { pan, aadhaar, gst, ifsc, vehicleNumber, passport, voterId, bankAccountNumber } from './generators/documents.js';
import { companyName, designation, industry, salary, employeeId }                 from './generators/business.js';
import { dateOfBirth, age, pastDate, futureDate, recentDate, amount, price, otp, pin, token, uuid, cuid, objectId, gender, boolean, number, float, oneOf, manyOf, color, word, sentence, lorem, url, slug, hashtag } from './generators/misc.js';
import { person, persons }                                                         from './generators/person.js';

/**
 * fake — International fake data generator
 *
 * Default locale: 'in' (India)
 * Supported: in, us, uk, de, fr, jp, br, cn, ng, es, it, au, ca
 *
 * @example
 * import { fake } from 'fake-data-in';
 *
 * fake.name()                      // "Rohit Sharma"
 * fake.name('male', 'us')         // "Michael Johnson"
 * fake.phone('uk')                // "+44 7911 123456"
 * fake.person({ locale: 'us' })   // complete US profile
 */
export const fake = {
  // ── Names ──────────────────────────────────────────────────────
  name:       (gender, locale) => fullName(gender, locale),
  firstName:  (gender, locale) => firstName(gender, locale),
  lastName:   (locale)         => lastName(locale),
  maleName:   (locale)         => maleName(locale),
  femaleName: (locale)         => femaleName(locale),

  // ── Contact ────────────────────────────────────────────────────
  phone:      (locale, options) => phone(locale, options),
  email:      (name, locale)   => email(name, locale),
  upi:        (name)           => upiId(name, 'in'),  // India only
  username:   (name, locale)   => username(name, locale),
  website:    (locale)         => website(locale),
  ip:         ()               => ipv4(),
  ipv4:       ()               => ipv4(),
  ipv6:       ()               => ipv6(),
  macAddress: ()               => macAddress(),
  safePhone:  (locale)         => safePhone(locale),

  // ── Location ───────────────────────────────────────────────────
  city:         (locale)       => city(locale),
  state:        (locale)       => state(locale),
  country:      (locale)       => country(locale),
  address:      (locale)       => address(locale),
  zipCode:      (locale)       => zipCode(locale),
  pincode:      ()             => pincode('in'),       // India alias
  cityWithState:(locale)       => cityWithState(locale),
  timezone:     ()             => timezone(),
  currencyCode: (locale)       => currencyCode(locale),
  currencySymbol:(locale)      => currencySymbol(locale),

  // ── India Documents ────────────────────────────────────────────
  pan:          (type)         => pan(type),
  aadhaar:      (options)      => aadhaar(options),
  gst:          ()             => gst(),
  ifsc:         ()             => ifsc(),
  vehicleNumber:()             => vehicleNumber(),
  passport:     ()             => passport(),
  voterId:      ()             => voterId(),
  bankAccount:  ()             => bankAccountNumber(),

  // ── Business ───────────────────────────────────────────────────
  company:      (options)      => companyName(options),
  designation:  ()             => designation(),
  industry:     ()             => industry(),
  salary:       (options)      => salary(options),
  employeeId:   ()             => employeeId(),

  // ── Date & Time ────────────────────────────────────────────────
  dob:          (options)      => dateOfBirth(options),
  age:          (options)      => age(options),
  pastDate:     (days)         => pastDate(days),
  futureDate:   (days)         => futureDate(days),
  recentDate:   (options)      => recentDate(options),

  // ── Money ──────────────────────────────────────────────────────
  amount:       (options)      => amount(options),
  price:        (options)      => price(options),

  // ── IDs & Tokens ───────────────────────────────────────────────
  otp:          (length)       => otp(length),
  pin:          (length)       => pin(length),
  token:        (length)       => token(length),
  uuid:         ()             => uuid(),
  cuid:         ()             => cuid(),
  objectId:     ()             => objectId(),

  // ── Misc ───────────────────────────────────────────────────────
  gender:       (options)      => gender(options),
  boolean:      ()             => boolean(),
  number:       (min, max)     => number(min, max),
  float:        (min, max, d)  => float(min, max, d),
  oneOf:        (arr)          => oneOf(arr),
  manyOf:       (arr, count)   => manyOf(arr, count),
  color:        (options)      => color(options),
  word:         ()             => word(),
  sentence:     (words)        => sentence(words),
  lorem:        (sentences)    => lorem(sentences),
  url:          (options)      => url(options),
  slug:         ()             => slug(),
  hashtag:      ()             => hashtag(),

  // ── Profiles ───────────────────────────────────────────────────
  person:       (options)      => person(options),
  persons:      (count, opts)  => persons(count, opts),

  // ── Meta ───────────────────────────────────────────────────────
  locales:      () => SUPPORTED_LOCALES,
};

export default fake;

// Named exports
export { firstName, lastName, fullName, maleName, femaleName, SUPPORTED_LOCALES };
export { phone, safePhone, email, upiId, username, website, ipv4, ipv6, macAddress };
export { city, state, country, address, zipCode, pincode, cityWithState, timezone };
export { pan, aadhaar, gst, ifsc, vehicleNumber, passport, voterId, bankAccountNumber };
export { companyName, designation, industry, salary, employeeId };
export { dateOfBirth, age, pastDate, futureDate, amount, price };
export { otp, pin, token, uuid, cuid, objectId };
export { gender, boolean, number, float, oneOf, manyOf, color, word, sentence, lorem, url, slug, hashtag };
export { person, persons };
