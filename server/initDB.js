import Database from "better-sqlite3";
import path from "path";
import bcrypt from "bcrypt";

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
    isActive INTEGER DEFAULT 1,
    description TEXT
  )
`
).run();

// Table to track user flags
db.prepare(
  `
  CREATE TABLE IF NOT EXISTS flags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    flagger_id INTEGER NOT NULL,
    flagged_id INTEGER NOT NULL,
    timestamp INTEGER DEFAULT (strftime('%s','now')),
    UNIQUE(flagger_id, flagged_id),
    FOREIGN KEY (flagger_id) REFERENCES users(id),
    FOREIGN KEY (flagged_id) REFERENCES users(id)
  )
`
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS likes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    liker_id INTEGER NOT NULL,
    liked_id INTEGER NOT NULL,
    UNIQUE(liker_id, liked_id),
    FOREIGN KEY (liker_id) REFERENCES users(id),
    FOREIGN KEY (liked_id) REFERENCES users(id)
  )
`
).run();

// ensure default admin user exists
const admin = db
  .prepare("SELECT id FROM users WHERE email = ?")
  .get("admin@admin.com");
if (!admin) {
  const hashed = bcrypt.hashSync("superpassword", 10);
  db.prepare(
    `
    INSERT INTO users (name, email, password, age, gender, preference, hobbies, location, photos, role, description)
    VALUES ('Admin', 'admin@admin.com', ?, 0, '', '', '[]', '', '[]', 'admin', '')
  `
  ).run(hashed);
  console.log("✅ Admin user created");
}

console.log("✅ Users table ensured in", dbPath);

export default db;
