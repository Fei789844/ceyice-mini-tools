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
const menu = [
  {base:'奶香', choices:[
    ['可可','热可可','先用两勺温牛奶把一小勺可可粉搅开，再兑入一杯热牛奶。'],
    ['红茶','鲜奶红茶','半杯热水泡一包红茶，三分钟后取出茶包，倒入半杯热牛奶。']]},
  {base:'果香', choices:[
    ['苹果','肉桂苹果饮','半个苹果切薄片，加一杯水和一小撮肉桂粉，小火煮五分钟。'],
    ['柑橘','橙香红茶','泡一杯红茶，取出茶包后放两片洗净的橙子，用勺背轻压一下。']]},
  {base:'谷物香', choices:[
    ['燕麦','热燕麦奶','两勺即食燕麦加一杯牛奶，小火边搅边煮三分钟，带着麦片一起喝。'],
    ['芝麻','黑芝麻豆浆','一勺熟黑芝麻粉先用少量温豆浆搅匀，再倒入一杯加热好的豆浆。']]}
];
function home() {
  view.replaceChildren();
  line('h1','今天想喝点什么？');
  line('p','先挑喜欢的香味，再从两样配料里选一样。');
  menu.forEach(item=>button(item.base,()=>choose(item)));
}
function choose(item) {
  view.replaceChildren();
  line('small',item.base);
  line('h1','哪样配料合你口味？');
  item.choices.forEach(recipe=>button(recipe[0],()=>result(item,recipe)));
  button('换个香味',home);
}
function result(item,recipe) {
  view.replaceChildren();
  line('small',item.base+' · '+recipe[0]);
  line('h1',recipe[1]);line('p',recipe[2]);
  button('换个配料',()=>choose(item));button('重新选一杯',home);
}
home();
