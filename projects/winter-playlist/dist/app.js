const rounds = [
  ['想先听到哪种声音？', '木吉他扫弦', '低音提琴拨弦', '钢琴单音'],
  ['你喜欢怎样的节奏？', '能跟着轻轻哼', '鼓点有点摇摆', '两句之间留点空'],
  ['今晚打算怎么听？', '边收拾边唱', '窝在沙发上打拍子', '翻几页书，让音乐垫底']
];
const genres = [
  ['木吉他民谣', '搜「不插电 民谣 木吉他」。先挑一首只有人声和吉他的，副歌来了就跟着哼。'],
  ['小编制爵士', '搜「爵士三重奏 摇摆」。听听低音提琴怎样一步一步，把鼓和钢琴串起来。'],
  ['安静的独奏钢琴', '搜「慢速 独奏钢琴」。把音量拧小一点，翻页时也能听见琴键之间的停顿。']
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
