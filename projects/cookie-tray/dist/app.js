const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  const ratio = form.elements.target.valueAsNumber / form.elements.base.valueAsNumber;
  result.replaceChildren();
  const heading = document.createElement('h2');
  heading.textContent = form.elements.target.value+' 块饼干的用料';
  const list = document.createElement('ul');
  for (const [key,name] of [['flour','面粉'],['butter','黄油'],['sugar','糖']]) {
    const grams = form.elements[key].valueAsNumber * ratio;
    const amount = grams > 0 && grams < 0.05 ? '不足 0.1' : Number(grams.toFixed(1));
    const row = document.createElement('li');
    row.textContent = name+' '+amount+' 克';
    list.append(row);
  }
  result.append(heading,list);
});
