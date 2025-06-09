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

console.log("✅ Users table ensured in", dbPath);

export default db;
