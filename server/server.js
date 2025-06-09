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
  const { name, email, password, age, gender, preference, hobbies, location } =
    req.body;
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
    (name, email, password, age, gender, preference, hobbies, location, photos)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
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
    JSON.stringify(photoFilenames)
  );

  // Generate JWT for newly registered user
  const token = jwt.sign({ id: info.lastInsertRowid, email }, SECRET_KEY, {
    expiresIn: "2h",
  });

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
    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, {
      expiresIn: "2h",
    });
    res.json({ token });
  });
});

// Protected: Get All Users
app.get("/api/users", authenticateToken, (req, res) => {
  const users = db
    .prepare(
      `SELECT id, name, age, gender, preference, hobbies, location, photos FROM users`
    )
    .all();

  const parsed = users.map((u) => ({
    ...u,
    hobbies: JSON.parse(u.hobbies || "[]"),
    photos: JSON.parse(u.photos || "[]").map((fn) => `/uploads/${fn}`),
  }));

  res.json(parsed);
});

// Get current user profile
app.get("/api/users/:id", authenticateToken, (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const row = db
    .prepare(
      `
    SELECT id, name, age, gender, preference, hobbies, location, photos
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
  };

  res.json(user);
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
