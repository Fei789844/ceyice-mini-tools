const form = document.querySelector('form');
const result = document.querySelector('output');
form.addEventListener('input', () => { result.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const total = form.elements.total.valueAsNumber;
  const plates = form.elements.plates.valueAsNumber;
  const each = Math.floor(total / plates);
  const extra = total % plates;
  if (each === 0) {
    result.textContent = total + ' 盘各放 1 个，余下 ' + (plates - total) + ' 盘空着。';
  } else if (extra === 0) {
    result.textContent = '每盘 ' + each + ' 个，刚好分完。';
  } else {
    result.textContent = extra + ' 盘各放 ' + (each + 1) + ' 个，另外 ' + (plates - extra) + ' 盘各放 ' + each + ' 个。';
  }
});
