const form = document.querySelector('form');
const output = document.querySelector('output');
form.addEventListener('input', () => { output.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const length = form.elements.namedItem('length').valueAsNumber;
  const margin = form.elements.margin.valueAsNumber;
  const count = form.elements.count.valueAsNumber;
  const available = length - 2 * margin;
  if (available <= 0) {
    output.textContent = '两端留白占满了横杆，把留白调小一点。';
    return;
  }
  const spacing = available / (count - 1);
  output.textContent = '第一处距左端 ' + margin + ' 厘米，相邻挂点间隔约 ' + Number(spacing.toFixed(1)) + ' 厘米。';
});
