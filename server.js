const express = require('express');
const app = express();
const PORT = 3000;

// Middleware — JSON samajhne ke liye
app.use(express.json());
app.use(express.static('public'));
// =====================
// IN-MEMORY DATA STORE
// =====================
let users = [
  { id: 1, name: "Ali Hassan", email: "ali@example.com", age: 22 },
  { id: 2, name: "Sara Khan",  email: "sara@example.com", age: 25 }
];
let nextId = 3;

// =====================
// GET /  — Home Route
// =====================
app.get('/', (req, res) => {
  res.status(200).json({
    message: "DecodeLabs API is running! 🚀",
    endpoints: {
      "GET  /users":       "Sare users dekho",
      "GET  /users/:id":   "Ek user dekho ID se",
      "POST /users":       "Naya user banao",
      "GET  /health":      "Server check karo"
    }
  });
});

// =====================
// GET /health
// =====================
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime().toFixed(2) + " seconds"
  });
});

// =====================
// GET /users — Sare users
// =====================
app.get('/users', (req, res) => {
  res.status(200).json({
    success: true,
    count: users.length,
    data: users
  });
});

// =====================
// GET /users/:id — Ek user
// =====================
app.get('/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User ID ${id} nahi mila`
    });
  }

  res.status(200).json({
    success: true,
    data: user
  });
});

// =====================
// POST /users — Naya user banao
// =====================
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;

  // --- Validation (Gatekeeper Rule!) ---
  if (!name || !email || !age) {
    return res.status(400).json({
      success: false,
      message: "name, email aur age required hain"
    });
  }

  if (typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: "Name kam se kam 2 characters ka hona chahiye"
    });
  }

  if (!email.includes('@') || !email.includes('.')) {
    return res.status(400).json({
      success: false,
      message: "Valid email dein (jaise: abc@gmail.com)"
    });
  }

  if (typeof age !== 'number' || age < 1 || age > 120) {
    return res.status(400).json({
      success: false,
      message: "Age 1 se 120 ke beech honi chahiye"
    });
  }

  // Duplicate email check
  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({
      success: false,
      message: "Yeh email pehle se registered hai"
    });
  }

  // Naya user banao
  const newUser = { id: nextId++, name: name.trim(), email, age };
  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "User successfully bana gaya! ✅",
    data: newUser
  });
});

// =====================
// 404 Handler — Unknown routes
// =====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.path}' exist nahi karta`
  });
});

// =====================
// Server Start
// =====================
app.listen(PORT, () => {
  console.log(`✅ Server chal raha hai: http://localhost:${PORT}`);
});