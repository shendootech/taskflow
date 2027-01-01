// المهام في السيرفر: عرض، إضافة، تعليم، حذف
async function readBody(req) {
  let text = '';
  for await (const chunk of req) text += chunk;
  try {
    return JSON.parse(text) ?? {};
  } catch {
    return {};
  }
}

export async function tasksApi(db, req, res, path, send) {
  if (path === '/api/tasks' && req.method === 'GET') {
    return send(res, 200, db.prepare('SELECT * FROM tasks ORDER BY id').all());
  }

  if (path === '/api/tasks' && req.method === 'POST') {
    const { title } = await readBody(req);
    if (typeof title !== 'string' || !title.trim()) return send(res, 400, { error: 'اكتب اسم المهمة' });
    const { lastInsertRowid } = db.prepare('INSERT INTO tasks (title) VALUES (?)').run(title.trim());
    return send(res, 201, db.prepare('SELECT * FROM tasks WHERE id = ?').get(lastInsertRowid));
  }

  const match = path.match(/^\/api\/tasks\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const sql = {
      PATCH: 'UPDATE tasks SET done = 1 - done WHERE id = ?',
      DELETE: 'DELETE FROM tasks WHERE id = ?',
    }[req.method];
    if (sql) {
      const { changes } = db.prepare(sql).run(id);
      return changes ? send(res, 200, { ok: true }) : send(res, 404, { error: 'المهمة دي مش موجودة' });
    }
  }

  return send(res, 404, { error: 'العنوان ده مش موجود' });
}
