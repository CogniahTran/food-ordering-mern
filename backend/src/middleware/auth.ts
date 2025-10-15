import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

function extractToken(req: Request) {
  const h = (req.headers.authorization || '').replace('Bearer ', '');
  if (h) return h;
  // EventSource không gửi header -> nhận qua query ?token=
  const q = (req.query?.token as string) || '';
  return q;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = extractToken(req);
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as any;
    (req as any).user = payload;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}

export function requireAdmin(req: any, res: any, next: any) {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  next();
}
