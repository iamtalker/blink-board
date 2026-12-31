// 글자를 자모로 풀고, 도와주는 사람이 몇 번 읽어야 하는지 센다.
(function (root) {
  var L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
    T = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  var SPLIT = {};
  'ㄲㄱㄱ ㄸㄷㄷ ㅃㅂㅂ ㅆㅅㅅ ㅉㅈㅈ ㄳㄱㅅ ㄵㄴㅈ ㄶㄴㅎ ㄺㄹㄱ ㄻㄹㅁ ㄼㄹㅂ ㄽㄹㅅ ㄾㄹㅌ ㄿㄹㅍ ㅀㄹㅎ ㅄㅂㅅ ㅒㅑㅣ ㅖㅕㅣ ㅘㅗㅏ ㅙㅗㅐ ㅚㅗㅣ ㅝㅜㅓ ㅞㅜㅔ ㅟㅜㅣ ㅢㅡㅣ'
    .split(' ').forEach(function (s) { SPLIT[s[0]] = s.slice(1); });
  var BOARDS = {
    easy: { c: ['ㄱㄴㄷㄹㅁㅂ', 'ㅅㅇㅈㅊㅋ', 'ㅌㅍㅎ'], v: ['ㅏㅑㅓㅕ', 'ㅗㅛㅜㅠ', 'ㅡㅣㅐㅔ'] },
    fast: { c: ['ㅇㄴㄱㅁㅌ', 'ㅅㄹㅈㅊ', 'ㄷㅎㅍ', 'ㅂㅋ'], v: ['ㅏㅣㅓㅜㅐㅛ', 'ㅡㅗㅔㅕㅑㅠ'] },
    plain: { c: ['ㄱㄴㄷㄹㅁ', 'ㅂㅅㅇㅈㅊ', 'ㅋㅌㅍㅎ'], v: ['ㅏㅑㅓㅕㅗ', 'ㅛㅜㅠㅡㅣ', 'ㅐㅔ'] }
  };
  var CONS = 'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ';
  function jamo(text) {
    var out = '';
    Array.from(text).forEach(function (ch) {
      var i = ch.charCodeAt(0) - 0xAC00;
      if (i < 0 || i >= 11172) return;
      [L[Math.floor(i / 588)], V[Math.floor(i % 588 / 28)], T[i % 28]].forEach(function (j) { if (j !== ' ') out += SPLIT[j] || j; });
    });
    return out;
  }
  // turn이 참이면 자음을 고른 다음에는 모음 줄부터 읽는다
  function steps(text, board, turn) {
    var prev = '', c = board.c.map(function (r, i) { return { name: '자음 ' + (i + 1) + '줄', row: r }; }),
      v = board.v.map(function (r, i) { return { name: '모음 ' + (i + 1) + '줄', row: r }; });
    return Array.from(jamo(text)).map(function (x) {
      var rows = turn && prev && CONS.includes(prev) ? v.concat(c) : c.concat(v);
      var r = rows.findIndex(function (q) { return q.row.includes(x); }), k = rows[r].row.indexOf(x);
      prev = x;
      return { jamo: x, rows: rows.slice(0, r + 1).map(function (q) { return q.name; }), letters: Array.from(rows[r].row.slice(0, k + 1)), calls: r + k + 2 };
    });
  }
  function calls(text, board, turn) { return steps(text, board, turn).reduce(function (a, s) { return a + s.calls; }, 0); }
  var api = { BOARDS: BOARDS, jamo: jamo, steps: steps, calls: calls };
  if (typeof module !== 'undefined') module.exports = api; else root.Board = api;
})(this);
