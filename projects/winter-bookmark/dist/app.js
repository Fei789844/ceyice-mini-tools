const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  const total = form.elements.total.valueAsNumber;
  const read = form.elements.read.valueAsNumber;
  const days = form.elements.days.valueAsNumber;
  result.replaceChildren();
  if (read > total) {
    result.textContent = '已读页数超过了全书页数，请再核对一下。';
    return;
  }
  const remaining = total - read;
  if (!remaining) {
    result.textContent = '这本读完啦，可以把书签留给下一本了。';
    return;
  }
  const count = Math.min(days,remaining);
  const heading = document.createElement('h2');
  heading.textContent = '还剩 '+remaining+' 页，分 '+count+' 天读完';
  const list = document.createElement('ol');
  let start = read + 1;
  for (let day = 0; day < count; day++) {
    const pages = Math.floor(remaining/count) + Number(day < remaining%count);
    const end = start + pages - 1;
    const row = document.createElement('li');
    row.textContent = pages === 1 ? '第 '+end+' 页' : '第 '+start+'–'+end+' 页';
    list.append(row);
    start = end + 1;
  }
  result.append(heading,list);
});
