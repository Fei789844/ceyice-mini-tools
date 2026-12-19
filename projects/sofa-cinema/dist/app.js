const rounds = [
  ['片头从哪儿开始？', '雪天的小饭馆', '深夜的末班车', '山脚的旧车站'],
  ['谁的故事更想听？', '两位老友久别重逢', '乘客收到陌生来信', '背包客临时改道'],
  ['今晚最想等到哪一幕？', '散席前的一句玩笑', '谜底揭开的那一秒', '翻过山看见的日出']
];
const genres = [
  ['生活喜剧', '挑一部街坊或老友做主角的生活喜剧。看他们为一顿饭忙活，闹完别扭又坐回一桌。'],
  ['悬疑推理', '今晚适合封闭空间推理片。第一遍先猜猜谁在说谎，结尾再回想最早的那条线索。'],
  ['公路冒险', '找一部讲旅途的公路片。跟着主角在陌生小镇下车，看看绕路会遇见谁。']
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
    const counts = genres.map((_, index) => answers.filter(answer => answer === index).length);
    const winner = [...answers].reverse().find(answer => counts[answer] === Math.max(...counts));
    const [name, tip] = genres[winner];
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
