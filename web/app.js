// تشغيل الصفحة: بيجيب المهام ويرسمها، وبيضيف مهمة جديدة
import { all, add, row } from './tasks.js';

const list = document.querySelector('#list');
const form = document.querySelector('#add');

async function draw() {
  const tasks = await all();
  list.replaceChildren(...tasks.map(row));
  document.querySelector('#count').textContent = `المهام: ${tasks.length}`;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  await add(Object.fromEntries(new FormData(form)));
  form.reset();
  draw();
});

document.addEventListener('tasks-changed', draw);

const me = await fetch('/api/me').then(res => res.json());
document.querySelector('#hello').textContent = `أهلًا يا ${me.name}`;
draw();
