const form = document.querySelector('form');
const output = document.querySelector('output');
form.addEventListener('input', () => { output.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const photos = form.elements.photos.valueAsNumber;
  const seconds = form.elements.seconds.valueAsNumber;
  const extra = form.elements.extra.valueAsNumber;
  const tenths = photos * Math.round(seconds * 10) + Math.round(extra * 10);
  const minutes = Math.floor(tenths / 600);
  const remainder = tenths % 600 / 10;
  output.textContent = '预计片长 ' + (minutes ? minutes + ' 分 ' : '') + remainder + ' 秒。';
});
