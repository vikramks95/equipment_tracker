import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = Router();

function session(user) {
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return { token, username: user.username };
}

router.post('/register', async (req, res) => {
  const { username = '', password = '' } = req.body ?? {};
  if (String(username).trim().length < 3 || String(password).length < 6)
    return res.status(400).json({ message: 'Username needs 3+ characters, password 6+' });
  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({ username: String(username), passwordHash });
  res.status(201).json(session(user));
});

router.post('/login', async (req, res) => {
  const { username = '', password = '' } = req.body ?? {};
  const user = await User.findOne({ username: String(username).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.passwordHash)))
    return res.status(401).json({ message: 'Wrong username or password' });
  res.json(session(user));
});

export default router;
