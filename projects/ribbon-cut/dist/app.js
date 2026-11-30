'use strict';
const view = document.querySelector('#view');
const targets = [['四分之一', 1/4], ['三分之一', 1/3], ['一半', 1/2], ['三分之二', 2/3]];
function add(tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  view.appendChild(el);
  return el;
}
function button(text, run, cls) {
  const el = add('button', text);
  el.className = cls || '';
  el.onclick = run;
}
function home() {
  view.replaceChildren();
  add('h1', '这一剪，能分准吗？');
  add('p', '挑个比例，在整条丝带上找出你觉得该剪的位置。');
  targets.forEach(([label, fraction]) => button(label, () => play(label, fraction)));
}
function play(label, fraction) {
  view.replaceChildren();
  add('h1', '左边留' + label);
  add('p', '点一下丝带放下剪线，可以再点调整，也可以用方向键微调。');
  const strip = add('div', '');
  strip.className = 'strip';
  strip.tabIndex = 0;
  strip.setAttribute('role', 'slider');
  strip.setAttribute('aria-label', '剪线位置');
  strip.setAttribute('aria-valuemin', '0');
  strip.setAttribute('aria-valuemax', '100');
  const marker = document.createElement('i');
  strip.appendChild(marker);
  let position = 0;
  function move(next) {
    position = Math.min(100, Math.max(0, Math.round(next)));
    marker.style.left = position + '%';
    strip.setAttribute('aria-valuenow', position);
    strip.setAttribute('aria-valuetext', position + '%');
  }
  move(0);
  strip.onclick = event => {
    const rect = strip.getBoundingClientRect();
    move(100 * (event.clientX - rect.left) / rect.width);
  };
  strip.onkeydown = event => {
    const next = {ArrowLeft:position-1, ArrowRight:position+1, Home:0, End:100}[event.key];
    if (next !== undefined) { event.preventDefault(); move(next); }
  };
  button('就剪这里', () => {
    view.replaceChildren();
    add('h1', '左边留了 ' + position + '%');
    const target = fraction * 100;
    const gap = Math.round(Math.abs(position-target)*10)/10;
    add('p', gap === 0 ? '刚好剪在目标位置。' : '比目标' + (position > target ? '长' : '短') + '了整条丝带的 ' + gap + '%。');
    const chart = add('div', '');
    chart.className = 'strip result';
    chart.setAttribute('aria-hidden','true');
    chart.appendChild(marker);
    const guide = document.createElement('b');
    guide.style.left = target + '%';
    chart.appendChild(guide);
    add('p', '实线是你的剪线，虚线是' + label + '的位置。');
    button('再剪一次', () => play(label, fraction), 'primary');
    button('换个比例', home, 'back');
  }, 'primary');
  button('换个比例', home, 'back');
}
home();
