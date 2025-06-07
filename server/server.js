// server.ts
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from './initDB.js';

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your-secret-key';

app.use(cors());
app.use(bodyParser.json());

// Register Route
app.post('/api/register', async (req, res) => {
  const { name, email, password, age, gender, preference, hobbies, location, photos } = req.body;

  // Basic validation
  if (!email || !password) return res.status(400).json({ message: 'Email and password required.' });

  const userExists = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (userExists) return res.status(409).json({ message: 'Email already registered.' });

  const hashedPassword = await bcrypt.hash(password, 10);

  const insert = db.prepare(`
    INSERT INTO users (name, email, password, age, gender, preference, hobbies, location, photos)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insert.run(
    name,
    email,
    hashedPassword,
    age,
    gender,
    preference,
    JSON.stringify(hobbies || []),
    location,
    JSON.stringify(photos || [])
  );

  res.status(201).json({ message: 'User registered successfully.' });
});

// Login Route
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) return res.status(401).json({ message: 'Invalid credentials.' });

  bcrypt.compare(password, user.password, (err, match) => {
    if (!match) return res.status(401).json({ message: 'Invalid credentials.' });

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '2h' });
    res.json({ token });
  });
});

// app.get("/api/work",(req,res)=>{
//   res.status(200).send("OK")
// })

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
