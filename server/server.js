import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "./initDB.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;
const SECRET_KEY = process.env.SECRET_KEY || "your-secret-key";

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));

// JWT Authentication Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token provided." });
  }
  jwt.verify(token, SECRET_KEY, (err, payload) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token." });
    }
    req.user = payload; // { id, email }
    next();
  });
}

// Multer Setup
const uploadDir = "./uploads";
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Register Route
app.post("/api/register", upload.array("photos", 5), async (req, res) => {
  const {
    name,
    email,
    password,
    age,
    gender,
    preference,
    hobbies,
    location,
    description,
  } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required." });
  }

  // Check for existing user
  const userExists = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email);
  if (userExists) {
    return res.status(409).json({ message: "Email already registered." });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  const photoFilenames = req.files?.map((file) => file.filename) || [];

  // Insert user into DB
  const insert = db.prepare(`
    INSERT INTO users
    (name, email, password, age, gender, preference, hobbies, location, photos, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = insert.run(
    name,
    email,
    hashedPassword,
    parseInt(age),
    gender,
    preference,
    JSON.stringify(hobbies ? JSON.parse(hobbies) : []),
    location,
    JSON.stringify(photoFilenames),
    description
  );

  // Generate JWT for newly registered user
  const token = jwt.sign(
    { id: info.lastInsertRowid, email, role: "user" },
    SECRET_KEY,
    {
      expiresIn: "1h",
    }
  );

  res.status(201).json({ token });
});

// Login Route
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user) return res.status(401).json({ message: "Invalid credentials." });

  bcrypt.compare(password, user.password, (err, match) => {
    if (err || !match) {
      return res.status(401).json({ message: "Invalid credentials." });
    }

    // Issue JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      SECRET_KEY,
      { expiresIn: "1h" }
    );
    res.json({ token });
  });
});

// Protected: Get All Users
app.get("/api/users", authenticateToken, (req, res) => {
  const users = db
    .prepare(
      `SELECT id, name, age, gender, preference, hobbies, location, photos, description FROM users`
    )
    .all();

  const parsed = users.map((u) => ({
    ...u,
    hobbies: JSON.parse(u.hobbies || "[]"),
    photos: JSON.parse(u.photos || "[]").map((fn) => `/uploads/${fn}`),
    description: u.description,
  }));

  res.json(parsed);
});

// Get current user profile
app.get("/api/users/:id", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const row = db
    .prepare(
      `
    SELECT id, name, age, gender, preference, hobbies, location, photos, description
    FROM users
    WHERE id = ?
  `
    )
    .get(userId);

  if (!row) {
    return res.status(404).json({ message: "User not found." });
  }

  const user = {
    ...row,
    hobbies: JSON.parse(row.hobbies || "[]"),
    photos: JSON.parse(row.photos || "[]").map((fn) => `/uploads/${fn}`),
    description: row.description,
  };

  res.json(user);
});

// Update user profile
app.put("/api/users/:id", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.id, 10);

  if (req.user.id !== userId && req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const { name, age, location, description, hobbies } = req.body;

  try {
    db.prepare(
      `UPDATE users SET name = ?, age = ?, location = ?, description = ?, hobbies = ? WHERE id = ?`
    ).run(
      name,
      age,
      location,
      description,
      JSON.stringify(hobbies ?? []),
      userId
    );

    const row = db
      .prepare(
        `SELECT id, name, age, gender, preference, hobbies, location, photos, description FROM users WHERE id = ?`
      )
      .get(userId);

    const user = {
      ...row,
      hobbies: JSON.parse(row.hobbies || "[]"),
      photos: JSON.parse(row.photos || "[]").map((fn) => `/uploads/${fn}`),
      description: row.description,
    };

    res.json(user);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to update user", error: err.message });
  }
});

// Add a like (liker likes liked)
app.post("/api/likes", authenticateToken, (req, res) => {
  const { likedId } = req.body;
  const likerId = req.user.id;

  if (!likedId) {
    return res.status(400).json({ message: "likedId is required" });
  }

  try {
    const insert = db.prepare(`
      INSERT OR IGNORE INTO likes (liker_id, liked_id) VALUES (?, ?)
    `);
    insert.run(likerId, likedId);
    res.status(201).json({ message: "User liked successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to like user", error: err.message });
  }
});

// Get all users liked by current user
app.get("/api/likes/:userId", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.userId, 10);

  const likedUsers = db
    .prepare(`SELECT liked_id FROM likes WHERE liker_id = ?`)
    .all(userId)
    .map((row) => row.liked_id);

  res.json(likedUsers);
});

// Get users who liked current user but not liked back
app.get("/api/liked-you/:userId", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.userId, 10);

  const stmt = db.prepare(`
    SELECT l.liker_id FROM likes l
    WHERE l.liked_id = ?
      AND NOT EXISTS (
        SELECT 1 FROM likes WHERE liker_id = ? AND liked_id = l.liker_id
      )
  `);

  const likers = stmt.all(userId, userId).map((row) => row.liker_id);
  res.json(likers);
});

app.delete("/api/likes/:likedId", authenticateToken, (req, res) => {
  const likedId = parseInt(req.params.likedId, 10);
  const userId = req.user.id;

  try {
    db.prepare("DELETE FROM likes WHERE liker_id = ? AND liked_id = ?").run(
      userId,
      likedId
    );
    res.status(204).send();
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to remove like", error: err.message });
  }
});

// Get all matches (mutual likes) for a user
app.get("/api/matches/:userId", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.userId, 10);

  const stmt = db.prepare(
    `SELECT l1.liked_id AS match_id
     FROM likes l1
     JOIN likes l2 ON l1.liked_id = l2.liker_id AND l2.liked_id = l1.liker_id
     WHERE l1.liker_id = ?`
  );

  const matches = stmt.all(userId).map((row) => row.match_id);
  res.json(matches);
});

// Flag a user
app.post("/api/flags", authenticateToken, (req, res) => {
  const { flaggedId } = req.body;
  const flaggerId = req.user.id;
  if (!flaggedId) {
    return res.status(400).json({ message: "flaggedId is required" });
  }
  try {
    db.prepare(
      `INSERT OR IGNORE INTO flags (flagger_id, flagged_id) VALUES (?, ?)`
    ).run(flaggerId, flaggedId);
    res.status(201).json({ message: "User flagged" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to flag user", error: err.message });
  }
});

// Get flagged users with count (admin only)
app.get("/api/flagged-users", authenticateToken, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  const rows = db
    .prepare(
      `SELECT u.*, COUNT(f.id) as flags
     FROM users u
     JOIN flags f ON u.id = f.flagged_id
     GROUP BY u.id`
    )
    .all();

  const flagged = rows.map((u) => ({
    id: u.id,
    name: u.name,
    age: u.age,
    gender: u.gender,
    preference: u.preference,
    hobbies: JSON.parse(u.hobbies || "[]"),
    location: u.location,
    photos: JSON.parse(u.photos || "[]").map((fn) => `/uploads/${fn}`),
    flags: u.flags,
  }));

  res.json(flagged);
});

// Delete user (admin only)
app.delete("/api/users/:id", authenticateToken, (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }
  const id = parseInt(req.params.id, 10);
  try {
    // Remove all references to the user first to satisfy foreign key constraints
    db.prepare("DELETE FROM likes WHERE liker_id = ? OR liked_id = ?").run(
      id,
      id
    );
    db.prepare("DELETE FROM flags WHERE flagger_id = ? OR flagged_id = ?").run(
      id,
      id
    );
    db.prepare("DELETE FROM users WHERE id = ?").run(id);

    res.status(204).send();
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete user", error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
