require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const phoneRoutes = require('./routes/phones');
const accessoryRoutes = require('./routes/accessories');

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: false,
}));

app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/phones', phoneRoutes);
app.use('/api/accessories', accessoryRoutes);

app.use((err, req, res, next) => {
  if (!err) return next();
  console.error(err);
  res.status(400).json({ message: err.message || 'Bad request' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
