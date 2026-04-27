# fake-data-in 🌏

> International fake data generator — names, phones, addresses, emails, IDs and more.
> Works for **13 countries/locales**. Zero dependencies.

[![npm version](https://img.shields.io/npm/v/fake-data-in?color=39d0d8&labelColor=0d1117&style=flat-square)](https://www.npmjs.com/package/fake-data-in)
[![Zero deps](https://img.shields.io/badge/dependencies-0-c678dd?labelColor=0d1117&style=flat-square)](package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-f0c429?labelColor=0d1117&style=flat-square)](LICENSE)

---

## Why?

`faker.js` exists but returns `"John Smith"` in your Indian app and `"+1-555-234"` for an Indian phone.
**fake-data-in** generates data that actually looks right for each country.

---

## Install

```bash
npm install fake-data-in
```

---

## Quick Start

```js
import { fake } from 'fake-data-in';

// Default locale: India
fake.name()     // "Rohit Sharma"
fake.phone()    // "+91 98765 43210"
fake.email()    // "rohit.sharma@gmail.com"
fake.address()  // "42, Gandhi Colony, Lucknow, Uttar Pradesh 226001, India"

// Other locales
fake.name(null, 'us')    // "Michael Johnson"
fake.phone('uk')         // "+44 7911 123456"
fake.address('de')       // "42 Hauptstraße, Berlin, Berlin 10001, Germany"
```

---

## Supported Locales

| Code | Country      | Code | Country     |
|------|-------------|------|-------------|
| `in` | 🇮🇳 India (default) | `jp` | 🇯🇵 Japan |
| `us` | 🇺🇸 United States | `br` | 🇧🇷 Brazil |
| `uk` | 🇬🇧 United Kingdom | `cn` | 🇨🇳 China |
| `de` | 🇩🇪 Germany | `ng` | 🇳🇬 Nigeria |
| `fr` | 🇫🇷 France | `es` | 🇪🇸 Spain |
| `au` | 🇦🇺 Australia | `it` | 🇮🇹 Italy |
| `ca` | 🇨🇦 Canada | | |

```js
fake.locales() // ['in','us','uk','de','fr','jp','br','cn','ng','es','it','au','ca']
```

---

## Full API

### Names

```js
fake.name()                    // "Rahul Sharma"         (India, default)
fake.name(null, 'us')         // "Michael Johnson"       (USA)
fake.name('male', 'uk')       // "Oliver Smith"          (UK male)
fake.name('female', 'jp')     // "Tanaka Hina"           (Japan female, last first)
fake.firstName(null, 'de')    // "Thomas"
fake.lastName('fr')           // "Dubois"
fake.maleName('br')           // "Lucas Silva"
fake.femaleName('es')         // "María García"
```

---

### Contact

```js
fake.phone()          // "+91 98765 43210"      (India)
fake.phone('us')      // "+1 (212) 555-7890"
fake.phone('uk')      // "+44 7700 900123"
fake.phone('de')      // "+49 030 1234567"
fake.phone('jp')      // "+81 90-1234-5678"

fake.email()          // "rohit.sharma@gmail.com"
fake.email(null,'uk') // "oliver.smith@btinternet.com"

fake.username()       // "rohit_sharma42"
fake.website('uk')    // "https://www.techpro.co.uk"

// India only
fake.upi()            // "rohit.sharma@okaxis"

// Universal
fake.ipv4()           // "192.168.1.42"
fake.ipv6()           // "2001:0db8:85a3:0000:..."
fake.macAddress()     // "00:1A:2B:3C:4D:5E"
```

---

### Location

```js
fake.city()                 // "Lucknow"
fake.city('us')             // "San Francisco"
fake.state('uk')            // "England"
fake.country('de')          // "Germany"
fake.address()              // "326, Gandhi Colony, Lucknow, UP 226001, India"
fake.address('us')          // "42 Oak Street, Los Angeles, California 90002, United States"
fake.zipCode('uk')          // "EC1A 1BB"
fake.pincode()              // "226001"   (India alias for zipCode)
fake.cityWithState('au')    // { city: 'Sydney', state: 'New South Wales', country: 'Australia', countryCode: 'AU' }
fake.timezone()             // "Asia/Kolkata"
fake.currencyCode('uk')     // "GBP"
fake.currencySymbol('de')   // "€"
```

---

### India Documents

```js
fake.pan()                       // "ABCDE1234F"
fake.pan('company')              // "ABCCE1234F"  (4th char = C)
fake.aadhaar()                   // "412356789012"
fake.aadhaar({ masked: true })   // "XXXX-XXXX-9012"
fake.aadhaar({ dashes: true })   // "4123-5678-9012"
fake.gst()                       // "09ABCDE1234F1ZG"
fake.ifsc()                      // "HDFC0ABC123"
fake.vehicleNumber()             // "UP32 AB 1234"
fake.passport()                  // "A1234567"
fake.voterId()                   // "ABC1234567"
fake.bankAccount()               // "912345678901"
```

---

### Business

```js
fake.company()                     // "Sterling Solutions Pvt Ltd"
fake.company({ real: true })       // "Tata Consultancy Services"  (real Indian company)
fake.designation()                 // "Senior Software Engineer"
fake.industry()                    // "Information Technology"
fake.salary()                      // 1200000
fake.salary({ formatted: true })   // "₹12.0 LPA"
fake.employeeId()                  // "EMP04823"
```

---

### Date & Time

```js
fake.dob()                             // Date object
fake.dob({ format: 'DD/MM/YYYY' })     // "15/08/1995"
fake.dob({ format: 'YYYY-MM-DD' })     // "1995-08-15"
fake.dob({ format: 'MM/DD/YYYY' })     // "08/15/1995"  (US format)
fake.dob({ minAge: 18, maxAge: 30 })   // young adult
fake.age()                             // 28
fake.age({ min: 18, max: 25 })         // 22
fake.pastDate(30)                      // Date 30 days ago
fake.futureDate(90)                    // Date 90 days ahead
fake.recentDate({ days: 7 })           // Date within last 7 days
```

---

### Money

```js
fake.amount()                               // 45230
fake.amount({ min: 100, max: 5000 })        // 3421
fake.amount({ formatted: true, symbol: '₹' })  // "₹45,230"
fake.price()                                // 999
fake.price({ formatted: true, symbol: '$' })   // "$49.99"
```

---

### IDs & Tokens

```js
fake.otp()          // "482930"     (6 digits, default)
fake.otp(4)         // "8291"       (4 digits)
fake.pin()          // "4821"       (4 digit PIN)
fake.token()        // "Kj8xP2mNqR..."  (32 chars)
fake.token(64)      // (64 chars)
fake.uuid()         // "a4857486-919b-4e63-b316-f1133ad49ec8"
fake.cuid()         // "cl9ebqhxk000009jr..."
fake.objectId()     // "507f1f77bcf86cd799439011"
```

---

### Text & Misc

```js
fake.gender()                       // "Male" or "Female"
fake.gender({ binary: false })      // "Non-binary", "Prefer not to say" also possible
fake.boolean()                      // true or false
fake.number(1, 100)                 // 42
fake.float(0, 1, 4)                 // 0.7231
fake.color()                        // "Blue"
fake.color({ format: 'hex' })       // "#A46CE6"
fake.word()                         // "swift"
fake.sentence()                     // "The quick api process data module."
fake.lorem()                        // 3 sentences
fake.lorem(5)                       // 5 sentences
fake.url()                          // "https://www.techpro.io"
fake.slug()                         // "fast-api-4821"
fake.hashtag()                      // "#nodejs"
fake.oneOf(['a', 'b', 'c'])         // "b"
fake.manyOf(['a', 'b', 'c', 'd'], 2) // ['d', 'b']
```

---

### Complete Profiles

```js
// India profile (default)
fake.person()
// {
//   id: "uuid...",
//   name: "Rohit Sharma",
//   gender: "Male",
//   age: 28,
//   dob: "1998-03-15",
//   email: "rohit.sharma@gmail.com",
//   phone: "+91 98765 43210",
//   address: "42, Gandhi Colony, Mumbai, Maharashtra 400001, India",
//   pan: "ABCDE1234F",
//   aadhaar: "XXXX-XXXX-9012",
//   upi: "rohit.sharma@okaxis"
// }

// USA profile
fake.person({ locale: 'us' })
// { name: "Michael Johnson", phone: "+1 (212) 555-7890", ... }

// With work details
fake.person({ locale: 'in', withWork: true })
// Adds: company, designation, employeeId, salary

// Without documents (India)
fake.person({ locale: 'in', withDocuments: false })

// Generate 100 profiles
fake.persons(100, { locale: 'us' })

// Mixed locales
const users = [
  ...fake.persons(50, { locale: 'in' }),
  ...fake.persons(30, { locale: 'us' }),
  ...fake.persons(20, { locale: 'uk' }),
]
```

---

## CLI Usage

```bash
# Single value
npx fake-data-in name
npx fake-data-in phone
npx fake-data-in pan
npx fake-data-in uuid

# Multiple values
npx fake-data-in phone --count=5

# JSON output
npx fake-data-in person --json

# All available types
npx fake-data-in
```

---

## Tree-shakeable Named Imports

```js
// Import only what you need
import { pan, aadhaar, gst } from 'fake-data-in';
import { phone, email }      from 'fake-data-in';
import { uuid, otp, token }  from 'fake-data-in';
import { person, persons }   from 'fake-data-in';
```

---

## Common Use Cases

### Seed a database

```js
import { fake } from 'fake-data-in';

const users = fake.persons(500, { locale: 'in', withWork: true });
await db.users.insertMany(users);
```

### Unit tests

```js
import { fake } from 'fake-data-in';

it('should validate PAN', () => {
  const pan = fake.pan();           // "ABCDE1234F"
  expect(isValidPAN(pan)).toBe(true);
});

it('should register a user', async () => {
  const user = {
    name:  fake.name(),
    email: fake.email(),
    phone: fake.phone(),
    otp:   fake.otp(),
  };
  const result = await registerUser(user);
  expect(result.success).toBe(true);
});
```

### React UI with realistic data

```jsx
import { fake } from 'fake-data-in';

const demoUsers = fake.persons(10, { locale: 'in' });

export function UserList() {
  return demoUsers.map(u => (
    <UserCard key={u.id} name={u.name} email={u.email} city={u.city} />
  ));
}
```

---

## License

MIT © [Adarsh](https://github.com/growbharatbiz)

---

## Contributing

Issues, bugs, ideas — all welcome!
Want a new locale? Open a PR — locale files are tiny and easy to add.
