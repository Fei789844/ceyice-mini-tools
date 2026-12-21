const form = document.querySelector('form');
const output = document.querySelector('output');
const rounded = value => Number(value.toFixed(1));
form.addEventListener('input', () => { output.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const [width, height] = form.elements.paper.value.split(',').map(Number);
  const [x, y] = form.elements.ratio.value.split(',').map(Number);
  const scale = Math.min(width / x, height / y);
  const horizontal = rounded((width - x * scale) / 2);
  const vertical = rounded((height - y * scale) / 2);
  output.textContent = '照片 ' + rounded(x * scale) + ' × ' + rounded(y * scale) +
    ' 厘米，左右各留 ' + horizontal + ' 厘米，上下各留 ' + vertical + ' 厘米。';
});
