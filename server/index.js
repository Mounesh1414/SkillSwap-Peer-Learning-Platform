import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { mockUsers, mockMatches, mockRequests, mockSessions, mockNotifications } from './data/mockData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'SkillSwap API is running' });
});

app.get('/api/dashboard', (req, res) => {
  res.json({
    stats: {
      skills: 12,
      matches: 8,
      sessions: 24,
      rating: 4.8,
    },
    recommendations: mockMatches,
    notifications: mockNotifications,
  });
});

app.get('/api/users', (req, res) => {
  res.json({ users: mockUsers });
});

app.get('/api/matches', (req, res) => {
  res.json({ matches: mockMatches });
});

app.get('/api/requests', (req, res) => {
  res.json({ requests: mockRequests });
});

app.get('/api/sessions', (req, res) => {
  res.json({ sessions: mockSessions });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required.' });
  }

  return res.status(201).json({
    success: true,
    message: 'Registration successful',
    user: {
      id: 'u-100',
      name,
      email,
      role: 'user',
    },
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  const user = mockUsers[0];
  return res.json({
    success: true,
    message: 'Login successful',
    user: { ...user, email },
    token: 'demo-token',
  });
});

app.listen(PORT, () => {
  console.log(`SkillSwap API running on http://localhost:${PORT}`);
});
