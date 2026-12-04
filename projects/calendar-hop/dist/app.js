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
  line('h1', '跳过几天，是周几？');
  line('p', '如果今天是周五，三天后是周几？往前倒着数也算。一轮四题。');
  button('开始挑战', begin);
}
const days = ['周一','周二','周三','周四','周五','周六','周日'];
function begin() {
  const shifts = [-8,-5,-3,-1,1,3,5,8];
  deck = Array.from({length:4}, () => {
    const step = shifts.splice(Math.floor(Math.random()*shifts.length),1)[0];
    const start = Math.floor(Math.random()*7);
    return {start, step, end:(start+step+14)%7};
  });
  index = score = 0;
  question();
}
function question() {
  view.replaceChildren();
  const {start,step} = deck[index];
  line('small','第 '+(index+1)+' / 4 题');
  line('h1',Math.abs(step)+' 天'+(step>0?'后':'前')+'是周几？');
  line('div','今天是'+days[start]).className='arrow';
  const choices = line('div','');
  choices.className='choices';
  days.forEach((day,i)=>button(day,()=>answer(i),choices));
  button('重新开始',begin);
}
function answer(value) {
  const {start,step,end} = deck[index++];
  if(value===end) score++;
  view.replaceChildren();
  line('h1',value===end?'答对了':'是'+days[end]);
  const path = [days[start]];
  for(let n=1;n<=Math.abs(step);n++) path.push(days[(start+n*Math.sign(step)+14)%7]);
  line('p',path.join(' → '));
  if(index<deck.length) button('下一题',question);
  else {
    line('h2','这轮答对 '+score+' / 4 题');
    button('再来一轮',begin);
  }
}
home();
