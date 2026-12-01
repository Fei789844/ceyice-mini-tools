'use strict';
const directions = ['↗', '↘', '↙', '↖'];
const names = ['右上', '右下', '左下', '左上'];
const view = document.querySelector('#view');
let deck = [], index = 0, score = 0;
function line(tag, text, parent = view) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.appendChild(el);
  return el;
}
function button(text, fn, parent = view) {
  line('button', text, parent).onclick = fn;
}
function home() {
  view.replaceChildren();
  line('h1', '倒影里的箭头朝哪？');
  line('p', '竖着照镜子，或低头看水面。选出倒影的方向，一轮四题。');
  button('开始挑战', begin);
}
function begin() {
  deck = [];
  [true, false].forEach(vertical => {
    const pool = [0, 1, 2, 3];
    for (let i = 0; i < 2; i++) {
      const dir = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      deck.push({vertical, dir});
    }
  });
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  score = index = 0;
  question();
}
function question() {
  view.replaceChildren();
  const {vertical, dir} = deck[index];
  line('small', '第 ' + (index + 1) + ' / 4 题');
  line('h1', vertical ? '左右翻转后呢？' : '上下翻转后呢？');
  line('p', vertical ? '把纸上的箭头沿竖直中线翻过去。' : '想象箭头下方是一面平静的水面。');
  const art = line('div', directions[dir]); art.className = 'arrow'; art.setAttribute('aria-label', '原箭头朝' + names[dir]);
  const grid = line('div', ''); grid.className = 'choices';
  names.forEach((name, n) => button(directions[n] + ' ' + name, () => answer(n), grid));
  button('重新开始', begin);
}
function answer(n) {
  const {vertical, dir} = deck[index];
  const expected = (vertical ? [3,2,1,0] : [1,0,3,2])[dir];
  if (n === expected) score++;
  view.replaceChildren();
  line('h1', n === expected ? '答对了' : '倒影朝' + names[expected]);
  line('div', directions[dir] + ' → ' + directions[expected]).className = 'arrow';
  line('p', '原箭头朝' + names[dir] + '，' + (vertical ? '左右' : '上下') + '翻转后朝' + names[expected] + '。');
  index++;
  if (index < deck.length) button('下一题', question);
  else {
    line('h2', '这轮答对 ' + score + ' / 4 题');
    button('再来一轮', begin);
  }
}
home();
