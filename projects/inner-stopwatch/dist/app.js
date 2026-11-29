'use strict';
const view = document.querySelector('#view');
let goal = 10;
let start = null;
function add(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  view.appendChild(el);
  return el;
}
function action(text, fn, cls) {
  const el = add('button', text);
  el.className = cls || '';
  el.onclick = fn;
}
function choose() {
  start = null;
  view.replaceChildren();
  add('h1', '心里的十秒有多长？');
  add('p', '挑个时长。按下开始，凭感觉喊停，看看差了几秒。');
  [5, 10, 15].forEach(seconds => action(seconds + ' 秒', () => {
    goal = seconds;
    ready();
  }));
}
function ready(message) {
  start = null;
  view.replaceChildren();
  add('h1', '试试 ' + goal + ' 秒');
  add('p', message || '按下开始后，等你觉得时间到了就点停。');
  action('开始计时', begin, 'primary');
  action('换个时长', choose, 'back');
}
function begin() {
  view.replaceChildren();
  add('h1', '目标 ' + goal + ' 秒');
  add('p', '跟着自己的节奏。');
  action('停，就是现在', finish, 'primary');
  start = performance.now();
}
function finish() {
  if (start === null) return;
  const tenths = Math.round((performance.now() - start) / 100);
  start = null;
  const delta = tenths - goal * 10;
  view.replaceChildren();
  add('small', '目标 ' + goal + ' 秒');
  add('h1', '你数了 ' + (tenths / 10).toFixed(1) + ' 秒');
  add('p', delta === 0 ? '精确到十分之一秒，刚好！' :
    '按' + (delta < 0 ? '早' : '晚') + '了 ' + (Math.abs(delta) / 10).toFixed(1) + ' 秒。');
  action('再试同一时长', () => ready(), 'primary');
  action('换个时长', choose, 'back');
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && start !== null) ready('刚才离开了页面，准备好再开始一轮。');
});
choose();
