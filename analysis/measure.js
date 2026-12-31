// node analysis/measure.js kor_sentences.tsv : 글자 하나에 몇 번 읽는지 모든 문장으로 센다
const fs = require('fs'), { BOARDS, calls } = require('../board.js');
const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').map(l => l.split('\t')[2]);
const n = lines.reduce((a, l) => a + (l.match(/[가-힣]/g) || []).length, 0);
const m = (b, t) => (lines.reduce((a, l) => a + calls(l, BOARDS[b], t), 0) / n).toFixed(2);
console.log(lines.length, '문장', n, '글자');
console.log({ plain: m('plain', false), plainTurn: m('plain', true), easy: m('easy', true), fast: m('fast', true) });
