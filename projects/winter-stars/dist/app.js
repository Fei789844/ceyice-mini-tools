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
  line('h1','哪颗星不一样？');
  line('p','九颗星，有的四个角，有的五个角。点出那颗和另外八颗不同的星。');
  button('开始挑战',begin);
}
function begin() {
  const positions=Array.from({length:9},(_,i)=>i);
  deck=Array.from({length:4},()=>positions.splice(Math.floor(Math.random()*positions.length),1)[0]);
  score=index=0;
  question();
}
function sky(reveal) {
  const grid=line('div','');
  grid.className='window';
  for(let i=0;i<9;i++) {
    const special=i===deck[index];
    const five=index%2===0 ? special : !special;
    const pane=line(reveal?'span':'button','',grid);
    pane.className=reveal && special?'pane found':'pane';
    pane.setAttribute('aria-label','第 '+(i+1)+' 颗，'+(five?'五':'四')+'个角');
    line('span','',pane).className='star '+(five?'five':'four');
    if(!reveal) pane.onclick=()=>answer(i);
  }
}
function question() {
  view.replaceChildren();
  line('small','第 '+(index+1)+' / 4 题');
  line('h1','哪颗星不一样？');
  sky(false);
  button('重新开始',begin);
}
function answer(value) {
  const right=value===deck[index];
  if(right) score++;
  view.replaceChildren();
  line('h1',right?'找到了！':'看看圈出的这颗');
  line('p','第 '+(deck[index]+1)+' 颗有'+(index%2===0?'五':'四')+'个角。');
  sky(true);
  index++;
  if(index<deck.length) button('下一题',question);
  else {
    line('h2','这轮答对 '+score+' / 4 题');
    button('再来一轮',begin);
  }
}
home();
