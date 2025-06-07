// initDB.ts
import Database from 'better-sqlite3';

const db = new Database('users.db');

// Create users table if not exists
db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    age INTEGER,
    gender TEXT,
    preference TEXT,
    hobbies TEXT,
    location TEXT,
    photos TEXT
  )
`).run();

console.log('✅ Users table ensured.');

export default db;
