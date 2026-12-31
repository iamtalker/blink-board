const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { BOARDS, jamo, steps, calls } = require('../board.js');
const all = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣㅐㅔ';
const sort = s => [...s].sort().join('');
test('판마다 자모 26개가 한 번씩 있고 한 줄은 여섯 칸까지', () => {
  for (const b of Object.values(BOARDS)) {
    assert.strictEqual(sort(b.c.join('') + b.v.join('')), sort(all));
    for (const r of b.c.concat(b.v)) assert.ok(r.length <= 6);
  }
});
test('자모로 풀기', () => {
  assert.strictEqual(jamo('물 좀!'), 'ㅁㅜㄹㅈㅗㅁ');
  assert.strictEqual(jamo('까닭'), 'ㄱㄱㅏㄷㅏㄹㄱ');
  assert.strictEqual(jamo('왜 의예'), 'ㅇㅗㅐㅇㅡㅣㅇㅕㅣ');
});
test('모든 한글 글자를 어느 판으로도 적을 수 있다', () => {
  for (let i = 0; i < 11172; i++) {
    const ch = String.fromCharCode(0xAC00 + i), j = jamo(ch);
    assert.ok([...j].every(x => all.includes(x)), ch);
    // 유니코드 표준 분해와 자모 수를 견준다
    assert.ok(j.length >= ch.normalize('NFD').length, ch);
  }
});
test('손으로 센 값과 같다', () => {
  // 쉬운 판의 물: ㅁ 자음 1줄 다섯째(1+5), ㅜ 모음 2줄 셋째(2+3), ㄹ은 모음 다음이라 자음 1줄 넷째(1+4)
  assert.deepStrictEqual(steps('물', BOARDS.easy, true).map(s => s.calls), [6, 5, 5]);
  // 받침 다음의 자음은 모음 줄 셋을 지나야 한다. 각도: ㄱ2 ㅏ2 ㄱ2 ㄷ(3+1+3) ㅗ(2+1)
  assert.deepStrictEqual(steps('각도', BOARDS.easy, true).map(s => s.calls), [2, 2, 2, 7, 3]);
  assert.strictEqual(calls('', BOARDS.fast, true), 0);
});
test('페이지에 꼭 있어야 하는 말', () => {
  const h = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  for (const s of ['검토를 받지 않았고', '119', '1670-5529', 'CC BY 2.0', '14.4번', '11.8번', '10.3번']) assert.ok(h.includes(s), s);
});
