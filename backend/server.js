const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const APP_NAME = process.env.APP_NAME || "DevOps Mini Project";

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.json({ 
    status: "ok", 
    app: APP_NAME,
    time: new Date().toISOString()
  });
});

// About - Thông tin sinh viên
app.get('/about', (req, res) => {
  res.json({
    name: "Lương Thanh Lâm",
    studentId: "2251220173",           // ← THAY BẰNG MÃ SỐ SINH VIÊN CỦA BẠN
    class: "22CT1",              // ← THAY BẰNG LỚP (ví dụ: CNTT-K18)
    appName: APP_NAME
  });
});

// Model Todo
const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Todo = mongoose.model('Todo', todoSchema);

// GET all todos
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new todo
app.post('/api/todos', async (req, res) => {
  try {
    const newTodo = new Todo(req.body);
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

mongoose.connect(process.env.DB_URL)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Backend running on http://localhost:${PORT}`);
      console.log(`📋 About: http://localhost:${PORT}/about`);
      console.log(`❤️  Health: http://localhost:${PORT}/health`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
  });