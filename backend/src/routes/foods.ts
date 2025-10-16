import { Router } from 'express';
import Food from '../models/Food.js';
import { getPagination } from '../utils/pagination.js';
const r = Router();

r.get('/', async (req,res)=>{
  const { q, category, sort='-createdAt', page, limit } = req.query as any;
  const filter:any = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;

  const { page: currentPage, limit: pageSize, skip } = getPagination({ page, limit }, { page: 1, limit: 12 });
  const sortValue = typeof sort === 'string' ? sort : '-createdAt';

  const [items, total] = await Promise.all([
    Food.find(filter).sort(sortValue).skip(skip).limit(pageSize),
    Food.countDocuments(filter)
  ]);
  res.json({ items, total, page: currentPage, pages: Math.ceil(total / pageSize) });
});

export default r;
