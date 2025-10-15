import { Router } from 'express';
import Food from '../models/Food.js';
const r = Router();

r.get('/', async (req,res)=>{
  const { q, category, page='1', limit='12', sort='-createdAt' } = req.query as any;
  const filter:any = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;

  const skip = (parseInt(page)-1) * parseInt(limit);
  const [items, total] = await Promise.all([
    Food.find(filter).sort(sort).skip(skip).limit(parseInt(limit)),
    Food.countDocuments(filter)
  ]);
  res.json({ items, total, page: parseInt(page), pages: Math.ceil(total/parseInt(limit)) });
});

export default r;
