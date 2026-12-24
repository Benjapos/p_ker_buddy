// Runs the pure scoring functions embedded in public/results.html.
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', '..', 'public', 'results.html'), 'utf8');
const logic = html.slice(html.indexOf('// ===== LOGIC:BEGIN'), html.indexOf('// ===== LOGIC:END'));
// eslint-disable-next-line no-new-func
const calculateRankings = new Function(`${logic}; return calculateRankings;`)();

const wins = row => Object.fromEntries(calculateRankings([row]).map(r => [r.player, r.wins]));

test('a split partner already listed in winners is credited once', () => {
  expect(wins({ winners: 'Ben, Jona', split: 'TRUE', notes: 'split with jona' }))
    .toEqual({ Ben: 0.5, Jona: 0.5 });
});

test('a split partner named only in the notes is still credited', () => {
  expect(wins({ winners: 'Ben', split: 'TRUE', notes: 'split with Jona' }))
    .toEqual({ Ben: 0.5, Jona: 0.5 });
});
