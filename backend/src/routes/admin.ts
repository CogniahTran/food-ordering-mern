import { Router } from 'express';
import Food from '../models/Food.js';
import Order from '../models/Order.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import multer from 'multer';
import cloud from '../config/cloudinary.js';
import { sseBroadcast } from '../realtime/sse.js';
import { getPagination } from '../utils/pagination.js';
import { normalizeOrders } from '../utils/orders.js';

const upload = multer({ storage: multer.memoryStorage() });
const r = Router();
r.use(requireAuth, requireAdmin);

// Foods CRUD
r.get('/foods', async (_req, res) => {
  const foods = await Food.find().sort({ createdAt: -1 });
  res.json(foods);
});
r.post('/foods', async (req, res) => {
  const { name, price, category, imageUrl } = req.body;
  const f = await Food.create({ name, price, category, imageUrl });
  res.status(201).json(f);
});
r.put('/foods/:id', async (req, res) => {
  const f = await Food.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!f) return res.status(404).json({ message: 'Not found' });
  res.json(f);
});
r.delete('/foods/:id', async (req, res) => {
  await Food.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// Orders list + pagination/filter
r.get('/orders', async (req, res) => {
  const { status, page, limit } = req.query as any;
  const filter:any = {};
  if (status) filter.status = status;

  const { page: currentPage, limit: pageSize, skip } = getPagination({ page, limit }, { limit: 10 });

  // populate để fallback nếu thiếu snapshot
  const raw = await Order.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(pageSize)
    .populate('items.food')
    .lean();

  const items = normalizeOrders(raw);
  const totalDocs = await Order.countDocuments(filter);

  res.json({
    items,
    total: totalDocs,
    page: currentPage,
    pages: Math.ceil(totalDocs / pageSize)
  });
});


// Update order status
r.patch('/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  const o = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!o) return res.status(404).json({ message: 'Not found' });

  // 🔔 Báo admin về trạng thái
  sseBroadcast('order:status', { id: o._id, status: o.status, updatedAt: o.updatedAt });

  res.json(o);
});

// Upload to Cloudinary
r.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  const b64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
  const up = await cloud.uploader.upload(b64, { folder: 'food-ordering/foods' });
  res.json({ url: up.secure_url, public_id: up.public_id });
});

// Revenue stats
r.get('/stats/revenue', async (req, res) => {
  const { from, to, by='day' } = req.query as any;
  const match:any = { status: { $in: ['confirmed','delivering','done'] } };
  if (from || to) {
    match.createdAt = {};
    if (from) match.createdAt.$gte = new Date(from);
    if (to) match.createdAt.$lte = new Date(to);
  }
  const dateFmt = by === 'month' ? '%Y-%m' : '%Y-%m-%d';
  const agg = await Order.aggregate([
    { $match: match },
    { $group: {
        _id: { $dateToString: { date: '$createdAt', format: dateFmt, timezone: 'UTC' } },
        revenue: { $sum: '$total' },
        count: { $sum: 1 }
      } },
    { $sort: { _id: 1 } }
  ]);
  res.json(agg.map(x=>({ date:x._id, revenue:x.revenue, count:x.count })));
});

export default r;
