const rounds = [
  ['热菜还没上，想先聊什么？', '以前的糗事', '今天的小发现', '下次去哪玩'],
  ['你最想听哪种回答？', '一个老故事', '一个好用的点子', '一个新计划'],
  ['桌上要传一张卡，你挑哪张？', '记得那年', '最近真不错', '一起试试看']
];
const prompts = [
  ['聊一道老菜', '“小时候一闻到哪道菜，就知道家里要来客人了？”等对方讲完，再说说你家那道菜是谁掌勺。'],
  ['交换小发现', '“这星期有什么小东西，你用过就想推荐给别人？”吃的、听的、路过的小店都算。'],
  ['约一次小出走', '“下回要是多出半天空闲，你想拉上大家去哪儿？”从最近的一站开始聊，没准下顿饭就约好了。']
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
