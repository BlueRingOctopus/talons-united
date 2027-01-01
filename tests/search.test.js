// Run with: node --test tests/search.test.js
const { test } = require('node:test'), assert = require('node:assert'), searchIn = require('../src/js/search.js');
const items = [
  { name: 'Peril', also: 'SkyWing', text: 'dragon First seen in book 1 Power: firescales' },
  { name: 'Osprey', also: 'SkyWing', text: 'dragon First seen in book 1 Died in book 1' },
  { name: 'Coral', also: 'SeaWing', text: 'dragon First seen in book 2 Royal' },
  { name: 'Firescales', text: 'thing book 1 Scales that burn anything they touch' },
  { name: "Queen Coral's scrolls", text: 'thing book 2 Queen Coral is a writer' },
  { name: 'The Lost Heir', text: 'Book 2 2013' }, { name: 'Six-Claws', also: 'SandWing', text: 'dragon First seen in book 12' },
];
const names = (typed) => searchIn(items, typed).hits.map((x) => x.name);
test('the exact name comes first', () => { assert.equal(names('coral')[0], 'Coral'); assert.equal(names('firescales')[0], 'Firescales'); assert.equal(names('lost heir')[0], 'The Lost Heir'); });
test('a question works', () => assert.deepEqual(names('Who is Peril?'), ['Peril']));
test('facts are searched', () => assert.deepEqual(names('which SkyWings died'), ['Osprey']));
test('numbers must match exactly', () => assert.ok(!names('book 1').includes('Six-Claws')));
test('spelling mistakes are fixed, and it says so', () => { const r = searchIn(items, 'peirl'); assert.equal(r.hits[0].name, 'Peril'); assert.equal(r.fixed, 'peril'); });
test('a word it does not know is reported', () => { const r = searchIn(items, 'peril pancakes'); assert.deepEqual(r.missing, ['pancakes']); assert.equal(r.hits[0].name, 'Peril'); });
test('a title in front of a name is fine', () => assert.equal(names('queen coral')[0], 'Coral'));
test('a tribe is not swapped for a different one', () => assert.deepEqual(names('mudwing'), []));
test('half a word works', () => assert.equal(names('osp')[0], 'Osprey'));
test('nonsense, blanks and symbols find nothing', () => { for (const t of ['zzzzzz', '', '  ', '???', '<b>', '__proto__']) assert.deepEqual(names(t), [], t); });
