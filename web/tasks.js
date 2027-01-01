// المهام في الواجهة: الكلام مع السيرفر، وشكل كل مهمة
export const all = () => fetch('/api/tasks').then(res => res.json());

export const add = task =>
  fetch('/api/tasks', { method: 'POST', body: JSON.stringify(task) });

export const del = id =>
  fetch(`/api/task/${id}`, {
    method: 'DELETE' });

export const toggle = id => fetch(`/api/tasks/${id}`, { method: 'PATCH' });

export const row = task =>
  li(task, task.title);

function li(task, title, ...extra) {
  const item = document.createElement('li');

  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = Boolean(task.done);
  box.setAttribute('aria-label', title);
  box.onchange = () => toggle(task.id).then(changed);

  const text = document.createElement('span');
  text.className = 'title';
  text.textContent = title;

  const remove = document.createElement('button');
  remove.textContent = 'حذف';
  remove.onclick = () => del(task.id).then(changed);

  item.append(box, text, ...extra, remove);
  return item;
}

const changed = () => document.dispatchEvent(new Event('tasks-changed'));
