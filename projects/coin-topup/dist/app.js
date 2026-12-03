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
  line('h1', '还差几角满一元？');
  line('p', '手里有几角零钱？再添一点，刚好凑成一元。一轮四题。');
  button('开始挑战', begin);
}
function begin() {
  const pool = [1,2,3,4,5,6,7,8,9];
  deck = Array.from({length:4}, () => pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
  index = score = 0;
  question();
}
function question() {
  view.replaceChildren();
  const amount = deck[index];
  line('small','第 '+(index+1)+' / 4 题');
  line('h1','还差几角满一元？');
  line('div','已有 '+amount+' 角').className='arrow';
  const choices = line('div','');
  choices.className='choices';
  const correct = 10-amount;
  const values = [correct, correct%9+1, (correct+1)%9+1, (correct+2)%9+1].sort((a,b)=>a-b);
  for (const value of values) button(value+' 角',()=>answer(value),choices);
  button('重新开始',begin);
}
function answer(value) {
  const amount = deck[index++];
  const correct = 10-amount;
  if(value===correct) score++;
  view.replaceChildren();
  line('h1',value===correct?'刚好一元！':'再添 '+correct+' 角');
  line('p',amount+' 角 + '+correct+' 角 = 10 角，正好一元。');
  if(index<deck.length) button('下一题',question);
  else {
    line('h2','这轮答对 '+score+' / 4 题');
    button('再来一轮',begin);
  }
}
home();
