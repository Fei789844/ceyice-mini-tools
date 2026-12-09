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
const stitches = ['●','◆','▲'];
const patterns = ['01','001','012','011','0121','0021'];
function home() {
  view.replaceChildren();
  line('h1','下一针织什么花？');
  line('p','围巾上的花样一组一组重复。看完两组，挑出下一针。');
  button('开始挑战',begin);
}
function begin() {
  const pool = patterns.slice();
  deck = Array.from({length:4},()=>{
    const pattern = pool.splice(Math.floor(Math.random()*pool.length),1)[0];
    const offset = Math.floor(Math.random()*3);
    return Array.from(pattern,n=>stitches[(Number(n)+offset)%3]);
  });
  index=score=0;
  question();
}
function band(symbols) {
  const strip=line('div','');
  strip.className='band';
  symbols.forEach(symbol=>line('span',symbol,strip));
}
function question() {
  view.replaceChildren();
  line('small','第 '+(index+1)+' / 4 题');
  line('h1','下一针织什么花？');
  const group=deck[index];
  band([...group,...group,'？']);
  const choices=line('div','');
  choices.className='choices';
  stitches.forEach(symbol=>button(symbol,()=>answer(symbol),choices));
  button('重新开始',begin);
}
function answer(value) {
  const group=deck[index++];
  const right=value===group[0];
  if(right) score++;
  view.replaceChildren();
  line('h1',right?'接上了！':'下一针是 '+group[0]);
  line('p','每组都是 '+group.join(' ')+'，下一组又从 '+group[0]+' 开始。');
  band([...group,...group,group[0]]);
  if(index<deck.length) button('下一题',question);
  else {
    line('h2','这轮答对 '+score+' / 4 题');
    button('再来一轮',begin);
  }
}
home();
