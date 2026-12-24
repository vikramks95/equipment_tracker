import jwt from 'jsonwebtoken';

export const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

export function requireAuth(req, res, next) {
  try {
    req.user = verifyToken(req.headers.authorization?.replace('Bearer ', ''));
    next();
  } catch {
    res.status(401).json({ message: 'Please log in' });
  }
}
