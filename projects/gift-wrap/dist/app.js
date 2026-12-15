const form = document.querySelector('form');
const result = document.querySelector('#result');
form.addEventListener('input', () => result.replaceChildren());
form.addEventListener('submit', event => {
  event.preventDefault();
  const [length,width,height,overlap] = ['length','width','height','overlap']
    .map(key => Math.round(form.elements.namedItem(key).valueAsNumber * 10));
  const around = Math.ceil((2*(width+height)+overlap)/10);
  const along = Math.ceil((length+2*height)/10);
  const heading = document.createElement('h2');
  heading.textContent = around+' × '+along+' 厘米';
  const guide = document.createElement('p');
  guide.textContent = '把 '+along+' 厘米的纸边对齐盒长，礼盒放在中间。用另一个方向绕盒身一圈，贴好接缝，再把两端折进去。';
  const note = document.createElement('p');
  note.textContent = '两端各预留一个盒高，裁纸尺寸向上取整到厘米。先试包，再修去多余纸边。';
  result.replaceChildren(heading,guide,note);
});
