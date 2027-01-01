// نقطة البداية: بيقدّم صفحات web/ ويبعت طلبات /api للملفات اللي في server/
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { openDb } from './server/db.js';
import { tasksApi } from './server/tasks.js';
import { currentUser } from './server/login.js';

const FILES = {
  '/': ['index.html', 'text/html'],
  '/app.js': ['app.js', 'text/javascript'],
  '/tasks.js': ['tasks.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'],
};

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body === undefined ? '' : JSON.stringify(body));
};

export function createServer(db) {
  return http.createServer(async (req, res) => {
    try {
      const path = req.url.split('?')[0];
      if (path === '/api/me') return send(res, 200, currentUser());
      if (path.startsWith('/api/tasks')) return await tasksApi(db, req, res, path, send);
      if (path.startsWith('/api/')) return send(res, 404, { error: 'العنوان ده مش موجود' });

      const file = FILES[path];
      if (!file) return send(res, 404, { error: 'الصفحة دي مش موجودة' });
      const body = await readFile(new URL(`./web/${file[0]}`, import.meta.url));
      res.writeHead(200, { 'Content-Type': `${file[1]}; charset=utf-8` });
      res.end(body);
    } catch (err) {
      console.error(err);
      send(res, 500, { error: 'حصلت مشكلة في السيرفر' });
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 3000;
  createServer(openDb('taskflow.db')).listen(port, '127.0.0.1', () => {
    console.log(`TaskFlow شغال على http://localhost:${port}`);
  });
}
