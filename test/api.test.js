import test from 'node:test';
import assert from 'node:assert/strict';
import { openDb } from '../server/db.js';
import { createServer } from '../server.js';

async function start(t) {
  const server = createServer(openDb(':memory:'));
  await new Promise(ready => server.listen(0, '127.0.0.1', ready));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}`;
  return (path, options) => fetch(base + path, { ...options, headers: { connection: 'close' } });
}
const tasks = async call => (await call('/api/tasks')).json();

test('أول تشغيل فيه 3 مهام', async t => {
  assert.equal((await tasks(await start(t))).length, 3);
});

test('إضافة مهمة جديدة', async t => {
  const call = await start(t);
  const res = await call('/api/tasks', { method: 'POST', body: JSON.stringify({ title: 'أجرّب Claude Code' }) });
  assert.equal(res.status, 201);
  assert.equal((await tasks(call)).at(-1).title, 'أجرّب Claude Code');
});

test('المهمة الفاضية مرفوضة', async t => {
  const call = await start(t);
  const res = await call('/api/tasks', { method: 'POST', body: JSON.stringify({ title: '  ' }) });
  assert.equal(res.status, 400);
});

test('السيرفر بيحذف المهمة', async t => {
  const call = await start(t);
  assert.equal((await call('/api/tasks/2', { method: 'DELETE' })).status, 200);
  assert.equal((await tasks(call)).length, 2);
});

test('تعليم المهمة إنها خلصت', async t => {
  const call = await start(t);
  await call('/api/tasks/1', { method: 'PATCH' });
  assert.equal((await tasks(call))[0].done, 1);
});
