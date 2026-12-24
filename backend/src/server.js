import http from 'node:http';
import express from 'express';
import { Server } from 'socket.io';
import connectDB from './config/database.js';
import authRoutes from './routes/auth.js';
import equipmentRoutes from './routes/equipment.js';
import { requireAuth, verifyToken } from './middleware/auth.js';

const { PORT = 5000, MONGO_URI, JWT_SECRET } = process.env;
if (!MONGO_URI || !JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Only logged-in clients may receive live updates
io.use((socket, next) => {
  try {
    verifyToken(socket.handshake.auth.token);
    next();
  } catch {
    next(new Error('Unauthorized'));
  }
});

app.set('io', io);
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/equipment', requireAuth, equipmentRoutes);

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'Username is already taken' });
  console.error(err);
  res.status(err.status || 500).json({ message: 'Request failed' });
});

await connectDB(MONGO_URI);
server.listen(PORT, () => console.log(`API listening on port ${PORT}`));
