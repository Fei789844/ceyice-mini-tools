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
  line('h1','雪花落在哪一格？');
  line('p','看一眼窗上的雪花，记住位置。等你点了「记好了」，再去空窗格里找它。');
  button('开始挑战',begin);
}
function begin() {
  const panes=Array.from({length:9},(_,i)=>i);
  deck=Array.from({length:4},()=>panes.splice(Math.floor(Math.random()*panes.length),1)[0]);
  score=index=0;
  showWindow(false);
}
function showWindow(hidden) {
  view.replaceChildren();
  line('small','第 '+(index+1)+' / 4 题');
  line('h1',hidden?'刚才是哪一格？':'记住雪花的位置');
  const grid=line('div','');
  grid.className='window';
  for(let i=0;i<9;i++) {
    const pane=line(hidden?'button':'span',hidden?String(i+1):(i===deck[index]?'❄':''),grid);
    pane.className='pane';
    if(hidden) pane.onclick=()=>answer(i);
  }
  if(!hidden) button('记好了',()=>showWindow(true));
  button('重新开始',begin);
}
function answer(value) {
  const target=deck[index++];
  const right=value===target;
  if(right) score++;
  view.replaceChildren();
  line('h1',right?'找到了！':'雪花在第 '+(target+1)+' 格');
  const grid=line('div','');
  grid.className='window';
  for(let i=0;i<9;i++) line('span',i===target?'❄':String(i+1),grid).className='pane';
  if(index<deck.length) button('下一题',()=>showWindow(false));
  else {
    line('h2','这轮答对 '+score+' / 4 题');
    button('再来一轮',begin);
  }
}
home();
