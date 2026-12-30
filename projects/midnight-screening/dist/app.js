const form = document.querySelector('form');
const output = document.querySelector('output');
form.addEventListener('input', () => { output.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const { hours, minutes, seconds } = form.elements;
  const offset = hours.valueAsNumber * 3600 + minutes.valueAsNumber * 60 + seconds.valueAsNumber;
  if (!offset) {
    output.textContent = '1 月 1 日 00:00:00 按下播放。';
    return;
  }
  const start = 86400 - offset;
  const parts = [Math.floor(start / 3600), Math.floor(start / 60) % 60, start % 60];
  const clock = parts.map(part => String(part).padStart(2, '0')).join(':');
  output.textContent = '12 月 31 日 ' + clock + ' 按下播放。';
});
