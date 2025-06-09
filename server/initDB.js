import Database from "better-sqlite3";
import path from "path";

// Resolve the database file path
const dbPath = path.resolve(process.cwd(), "users.db");
const db = new Database(dbPath);

// Ensure the users table exists with the full schema
db.prepare(
  `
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
    photos TEXT,
    role TEXT DEFAULT 'user',
    isActive INTEGER DEFAULT 1
  )
`
).run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS likes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    liker_id INTEGER NOT NULL,
    liked_id INTEGER NOT NULL,
    UNIQUE(liker_id, liked_id),
    FOREIGN KEY (liker_id) REFERENCES users(id),
    FOREIGN KEY (liked_id) REFERENCES users(id)
  )
`).run();

console.log("✅ Users table ensured in", dbPath);

export default db;
