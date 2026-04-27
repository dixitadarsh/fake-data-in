#!/usr/bin/env node
import { fake } from '../src/index.js';

const R='\x1b[0m',B='\x1b[1m';
const cy=s=>`\x1b[96m${s}${R}`, gr=s=>`\x1b[92m${s}${R}`, dm=s=>`\x1b[90m${s}${R}`, yw=s=>`\x1b[93m${s}${R}`;

const args = process.argv.slice(2);
const cmd  = args[0];
const count = parseInt(args.find(a => a.startsWith('--count='))?.split('=')[1]) || 1;
const json  = args.includes('--json');

const GENERATORS = {
  name:         () => fake.name(),
  'first-name': () => fake.firstName(),
  'last-name':  () => fake.lastName(),
  phone:        () => fake.phone(),
  email:        () => fake.email(),
  upi:          () => fake.upi(),
  address:      () => fake.address(),
  city:         () => fake.city(),
  state:        () => fake.state(),
  pincode:      () => fake.pincode(),
  pan:          () => fake.pan(),
  aadhaar:      () => fake.aadhaar({ dashes: true }),
  gst:          () => fake.gst(),
  ifsc:         () => fake.ifsc(),
  vehicle:      () => fake.vehicleNumber(),
  company:      () => fake.company(),
  designation:  () => fake.designation(),
  salary:       () => fake.salary({ formatted: true }),
  otp:          () => fake.otp(),
  uuid:         () => fake.uuid(),
  person:       () => fake.person(),
};

if (!cmd || cmd === '--help') {
  console.log('');
  console.log(cy('  fake-data-in') + dm(' — Indian fake data generator'));
  console.log('');
  console.log(B + '  Usage:' + R);
  console.log(`  ${cy('npx fake-data-in')} ${yw('<type>')} ${dm('[--count=N] [--json]')}`);
  console.log('');
  console.log(B + '  Types:' + R);
  const cols = Object.keys(GENERATORS);
  for (let i = 0; i < cols.length; i += 3) {
    const row = cols.slice(i, i+3).map(k => yw(k.padEnd(14))).join('');
    console.log(`  ${row}`);
  }
  console.log('');
  console.log(B + '  Examples:' + R);
  console.log(`  npx fake-data-in name`);
  console.log(`  npx fake-data-in phone --count=5`);
  console.log(`  npx fake-data-in person --json`);
  console.log(`  npx fake-data-in pan --count=3`);
  console.log('');
  process.exit(0);
}

const gen = GENERATORS[cmd];
if (!gen) {
  console.error(`\n  Unknown type: ${cmd}\n  Run without args to see all types.\n`);
  process.exit(1);
}

const results = Array.from({ length: count }, () => gen());

if (json) {
  console.log(JSON.stringify(count === 1 ? results[0] : results, null, 2));
} else {
  results.forEach(r => {
    if (typeof r === 'object') {
      console.log('');
      Object.entries(r).forEach(([k, v]) => {
        console.log(`  ${cy(k.padEnd(14))} ${v}`);
      });
    } else {
      console.log(`  ${gr('❯')} ${r}`);
    }
  });
  console.log('');
}
