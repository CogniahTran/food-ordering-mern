// src/index.ts
import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { connectDB } from './db.js';
import foods from './routes/foods.js';
import orders from './routes/orders.js';
import auth from './routes/auth.js';
import admin from './routes/admin.js';
import { requireAuth, requireAdmin } from './middleware/auth.js';
import { sseHandler } from './realtime/sse.js';

const app = express();
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());

app.get('/', (_req,res)=>res.json({ ok: true, service: 'food-api' }));
app.use('/api/foods', foods);
app.use('/api/orders', orders);
app.use('/api/auth', auth);
app.use('/api/admin', admin);

// 👉 Tạo HTTP server + IO
app.get('/api/admin/stream', requireAuth, requireAdmin, sseHandler);

connectDB(env.MONGO_URI).then(()=>{
  app.listen(env.PORT, ()=>console.log(`API on http://localhost:${env.PORT}`));
});