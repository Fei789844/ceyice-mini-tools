const corners = {
  '玄关': ['把今天穿的鞋摆成一双。', '把钥匙放在明早顺手能拿到的地方。', '把围巾挂起来，空出门把手。'],
  '书桌': ['把空杯子送回厨房。', '把散纸叠好，待处理的放最上面。', '给明早要翻的本子腾个位置。'],
  '床头': ['把看完的书放回书架。', '把充电线理到床边一侧。', '擦一擦床头柜，给水杯留个空位。']
};
const choices = document.querySelector('#choices');
const plan = document.querySelector('#plan');
const steps = document.querySelector('#steps');
const statusLine = plan.querySelector('p');

function updateProgress() {
  const done = steps.querySelectorAll(':checked').length;
  statusLine.textContent = done === 3 ? '三件都做完了，今天就收到这儿。' : '已完成 ' + done + ' / 3';
}

for (const [corner, tasks] of Object.entries(corners)) {
  const button = document.createElement('button');
  button.textContent = corner;
  button.onclick = () => {
    choices.hidden = true;
    plan.hidden = false;
    plan.querySelector('h2').textContent = corner;
    steps.replaceChildren();
    for (const task of tasks) {
      const label = document.createElement('label');
      const check = document.createElement('input');
      check.type = 'checkbox';
      const text = document.createElement('span');
      text.textContent = task;
      label.append(check, text);
      steps.append(label);
    }
    updateProgress();
  };
  choices.append(button);
}
steps.onchange = updateProgress;
document.querySelector('#back').onclick = () => {
  plan.hidden = true;
  choices.hidden = false;
};
