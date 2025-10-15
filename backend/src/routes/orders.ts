import { Router } from 'express';
import Joi from 'joi';
import Food from '../models/Food.js';
import Order from '../models/Order.js';
import { sseBroadcast } from '../realtime/sse.js';
const r = Router();

const schema = Joi.object({
  userName: Joi.string().required(),
  address: Joi.string().required(),
  phone: Joi.string().required(),
  items: Joi.array().items(Joi.object({
    foodId: Joi.string().required(),
    qty: Joi.number().integer().min(1).required(),
    note: Joi.string().allow('').optional()
  })).min(1).required()
});

r.post('/', async (req, res) => {
  const { value, error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });

  const ids = value.items.map((i:any)=>i.foodId);
  const foods = await Food.find({ _id: { $in: ids } }).lean();

  // map item -> snapshot giá & tên
  const items = value.items.map((i:any) => {
    const f:any = foods.find(x => String(x._id) === i.foodId) || {};
    const price = Number(f.price ?? 0);
    const name  = String(f.name ?? '');
    return {
      food: i.foodId,
      qty:  Number(i.qty),
      note: i.note,
      price,
      name,
    };
  });
  const total = items.reduce((sum:number, it:any) => sum + Number(it.price) * Number(it.qty), 0);

  const order = await Order.create({
    userName: value.userName,
    address:  value.address,
    phone:    value.phone,
    total,
    items
  });

  // 🔔 Thông báo admin có đơn mới
  sseBroadcast('order:new', {
    id: order._id, userName: order.userName, total: order.total, createdAt: order.createdAt
  });

  res.status(201).json(order);

});

r.get('/', async (_req,res)=>{
  const orders = await Order.find().sort({ createdAt: -1 }).populate('items.food');
  res.json(orders);
});

export default r;
