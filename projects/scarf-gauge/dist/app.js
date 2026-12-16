const form = document.querySelector('form');
const result = document.querySelector('output');
form.addEventListener('input', () => { result.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const gauge = form.elements.gauge.valueAsNumber;
  const width = form.elements.width.valueAsNumber;
  const repeat = Number(form.elements.repeat.value);
  const groups = Math.max(1, Math.round(gauge * width / (10 * repeat)));
  const stitches = groups * repeat;
  const actualWidth = Number((10 * stitches / gauge).toFixed(1));
  result.textContent = '起 ' + stitches + ' 针，预计宽 ' + actualWidth + ' 厘米。';
});
