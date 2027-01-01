const form = document.querySelector('form');
const start = document.querySelector('#start');
const output = document.querySelector('output');
const today = new Date();
start.valueAsDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
const format = new Intl.DateTimeFormat('zh-CN', {
  timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'
});
start.addEventListener('input', () => output.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  output.replaceChildren();
  for (const day of [7, 30, 100]) {
    const date = start.valueAsDate;
    date.setUTCDate(date.getUTCDate() + day - 1);
    const row = document.createElement('span');
    row.textContent = '第 ' + day + ' 天 · ' + format.format(date);
    output.append(row);
  }
});
