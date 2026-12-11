const view = document.querySelector('#view');

function line(tag, text, parent = view) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.appendChild(el);
  return el;
}
function button(text, fn, parent = view) {
  line('button', text, parent).onclick = fn;
}
const cards = [
  {to:'朋友', lines:[
    ['想约你','好久没一起散步了。这个周末有空吗？挑个有太阳的下午，我们去街角喝点热的。'],
    ['谢谢你','上次那通电话，我挂了以后心里轻快了好多。下次见面，我请你吃顿热乎的。']]},
  {to:'家人', lines:[
    ['报个平安','我这边挺好的，厚衣服也穿上了。等晚上你们吃完饭，我们打个电话。'],
    ['有点想家','天一冷就想吃家里的饭。下次回去让我来打下手，你教我那道拿手菜吧。']]},
  {to:'自己', lines:[
    ['歇一会儿','今天先把电脑合上吧。洗个热水澡，换上最舒服的睡衣，剩下的明早再说。'],
    ['记件好事','把今天舍不得忘的那一刻写在这里吧。也许只是回家路上，有人替你扶了一下门。']]}
];
function home() {
  view.replaceChildren();
  line('h1','这张卡写给谁？');
  cards.forEach(card=>button(card.to,()=>choose(card)));
}
function choose(card) {
  view.replaceChildren();
  line('small','写给'+card.to);
  line('h1','想说点什么？');
  card.lines.forEach(([label,message])=>button(label,()=>result(card,message)));
  button('换个收卡人',home);
}
function result(card,message) {
  view.replaceChildren();
  const paper=line('article','');
  paper.className='postcard';
  line('small','冬日明信片',paper);line('h1','写给'+card.to,paper);
  line('p',message,paper);
  button('换一句',()=>choose(card));button('再写一张',home);
}
home();
