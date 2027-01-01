// قاعدة البيانات: SQLite اللي جاية مع Node، من غير أي تثبيت
import { DatabaseSync } from 'node:sqlite';

const FIRST_TASKS = ['أذاكر JavaScript', 'أراجع الـ API', 'أشتري قهوة'];

export function openDb(file) {
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  )`);

  const isNew = db.prepare("SELECT COUNT(*) AS n FROM sqlite_sequence WHERE name = 'tasks'").get().n === 0;
  if (isNew) {
    const add = db.prepare('INSERT INTO tasks (title) VALUES (?)');
    for (const title of FIRST_TASKS) add.run(title);
  }
  return db;
}
