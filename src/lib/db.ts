import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "learniee.db");

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initSchema();
  }
  return db;
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      subject TEXT NOT NULL,
      grade INTEGER NOT NULL,
      price REAL NOT NULL,
      teacher_name TEXT NOT NULL,
      teacher_rating REAL NOT NULL,
      description TEXT NOT NULL,
      duration TEXT NOT NULL,
      thumbnail_color TEXT NOT NULL DEFAULT '#6366f1'
    );
  `);
}
