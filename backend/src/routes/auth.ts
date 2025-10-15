import { Router } from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
const r = Router();

r.post('/register', async (req,res)=>{
  const { email, password, name } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  const u = await User.create({ email, passwordHash, name });
  res.status(201).json({ id: u._id, email: u.email });
});

r.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const u:any = await User.findOne({ email });
  if (!u || !(await u.checkPassword(password))) return res.status(401).json({ message:'Invalid credentials' });
  const token = jwt.sign({ sub: u._id, email: u.email, role: u.role }, env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, role: u.role });
});

export default r;
