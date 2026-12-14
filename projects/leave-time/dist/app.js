const form = document.querySelector('form');
const result = document.querySelector('#result');
function clockLabel(minutes) {
  const day = Math.floor(minutes / 1440);
  const time = minutes - day * 1440;
  const hh = String(Math.floor(time / 60)).padStart(2,'0');
  const mm = String(time % 60).padStart(2,'0');
  const prefix = day === 0 ? '当天' : '提前 '+(-day)+' 天';
  return prefix+' '+hh+':'+mm;
}
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  const [hour,minute] = form.elements.arrival.value.split(':').map(Number);
  const arrive = hour*60 + minute - form.elements.buffer.valueAsNumber;
  const leave = arrive - form.elements.travel.valueAsNumber;
  const start = leave - form.elements.prep.valueAsNumber;
  const list = document.createElement('ul');
  for (const [label,time] of [['开始收拾',start],['出门',leave],['预计到达',arrive]]) {
    const row = document.createElement('li');
    row.textContent = label+' · '+clockLabel(time);
    list.append(row);
  }
  result.replaceChildren(list);
});
