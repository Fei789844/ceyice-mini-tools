const rounds = [
  ['哪块边角料最想留下？', '细长纸条', '四方纸片', '不规则碎片'],
  ['手边最想拿起什么？', '一支笔', '一把尺，压折痕', '一支胶棒'],
  ['做完想放在哪儿？', '读到一半的书里', '朋友的礼袋上', '冬天的手账里']
];
const crafts = [
  ['枝芽书签', '把纸裁成两指宽的长条，一头剪成圆角。沿长边画一枝冬青，再写上今天读到的那句话。'],
  ['翻页礼签', '把方纸对折成小卡片，封面画一扇窗，打开写一句只想说给收礼人的话。用胶带把背面贴在礼袋上。'],
  ['雪夜拼贴', '撕一条浅色纸当雪地，再用三两块深色碎纸拼成屋顶。给窗户贴一小块黄色，灯就亮了。']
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
    const counts = crafts.map((_, index) => answers.filter(answer => answer === index).length);
    const winner = [...answers].reverse().find(answer => counts[answer] === Math.max(...counts));
    const [name, tip] = crafts[winner];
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
