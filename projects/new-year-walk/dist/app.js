const rounds = [
  ['推开窗，最想听见什么？', '树梢的鸟叫', '摊主招呼客人', '巷口的自行车铃'],
  ['路上想停下来看看什么？', '叶尖上的霜', '刚出锅的早点', '老房子的门牌'],
  ['新年第一张照片想拍什么？', '晨光里的树影', '热腾腾的早餐', '拐角处的小店']
];
const prompts = [
  ['去公园追晨光', '沿最近的林荫道走 10 分钟，找一棵喜欢的树。花 10 分钟拍下树梢、树皮和地上的影子，再慢慢走回去。'],
  ['去早市吃口热的', '用 10 分钟走到附近的早餐摊，给自己留 10 分钟坐下吃份热早餐。回来的 10 分钟，留意哪家店已经贴上了新年窗花。'],
  ['去街角找新风景', '沿熟悉的街走 5 分钟，再拐进一条没走过的小巷。花 10 分钟找一块有意思的招牌，拍下来，沿原路走回去。']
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
