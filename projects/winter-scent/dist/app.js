const rounds = [
  ['进门想先做什么？', '剥个橘子', '推窗透气', '泡杯热茶'],
  ['桌边想留哪样东西？', '一碟金桔', '一枚松果', '一只陶杯'],
  ['今晚想要哪种感觉？', '明亮清甜', '清凉安静', '暖和醇厚']
];
const scents = [
  ['橘皮清香', '剥橘子时慢一点，第一瓣留给自己。'],
  ['冬日松香', '下次路过松树，停一会儿，闻闻冬天的空气。'],
  ['焙茶暖香', '给杯里续点热茶，等香气慢慢冒上来。']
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
    const counts = scents.map((_, index) => answers.filter(answer => answer === index).length);
    const winner = [...answers].reverse().find(answer => counts[answer] === Math.max(...counts));
    const [name, tip] = scents[winner];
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
