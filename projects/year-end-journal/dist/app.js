const rounds = [
  ['翻今年的相册，会在哪张照片停一下？', '一张合照', '一处街角', '一件做完的小事'],
  ['抽屉里想留下什么？', '朋友写的便条', '一张车票', '改过几遍的草稿'],
  ['手记第一页想写给谁？', '今年陪过我的人', '以后还想去的地方', '刚开始尝试的自己']
];
const prompts = [
  ['从一个人写起', '“今年我常想起你说的那句……” 把那句话按记忆写下来，再记一笔当时你们在哪儿。'],
  ['从一处地方写起', '“那天下车，我先看到……” 只写眼前的一样东西，再写你为什么停下了脚步。'],
  ['从一件小事写起', '“第一次做这件事时，我连……都不会。” 翻翻最早的草稿，写下现在已经顺手的那个动作。']
];
const area = document.querySelector('#round');
const answers = [];
function button(label, action) {
  const element = document.createElement('button');
  element.textContent = label;
  element.onclick = action;
  area.append(element);
}
function render() {
  area.replaceChildren();
  const heading = document.createElement('h2');
  area.append(heading);
  if (answers.length === rounds.length) {
    const counts = prompts.map((_, index) => answers.filter(answer => answer === index).length);
    const winner = [...answers].reverse().find(answer => counts[answer] === Math.max(...counts));
    const [name, tip] = prompts[winner];
    heading.textContent = name;
    const text = document.createElement('p');
    text.textContent = tip;
    area.append(text);
    button('重新选', () => { answers.length = 0; render(); });
    return;
  }
  const [question, ...options] = rounds[answers.length];
  heading.textContent = (answers.length + 1) + '/3 · ' + question;
  options.forEach((label, index) => button(label, () => { answers.push(index); render(); }));
}
render();
