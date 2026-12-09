import { verifyToken } from '../services/authService.js';

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const decoded = verifyToken(token);
  if (!decoded || !decoded.studentId) {
    return res.status(401).json({ error: 'Invalid or expired session.' });
  }

  req.user = decoded;
  next();
}
