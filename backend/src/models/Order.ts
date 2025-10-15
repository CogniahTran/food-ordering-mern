import { Schema, model, Types } from 'mongoose';

const orderItemSchema = new Schema({
  food: { type: Types.ObjectId, ref: 'Food', required: true },
  qty: { type: Number, required: true, min: 1 },
  note: String,
  // ✔️ snapshot để hiển thị ổn định (kể cả Food bị xoá/sửa sau này)
  price: { type: Number }, // giá tại thời điểm đặt
  name:  { type: String }, // tên tại thời điểm đặt
});

const orderSchema = new Schema({
  userName: { type: String, default: '' },
  address:  { type: String, default: '' },
  phone:    { type: String, default: '' },
  status:   { type: String, default: 'pending' },
  total:    { type: Number, default: 0 },
  items:    [orderItemSchema]
}, { timestamps: true });

orderSchema.index({ createdAt: 1, status: 1 });

export default model('Order', orderSchema);
