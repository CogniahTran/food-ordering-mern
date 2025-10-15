import { Schema, model } from 'mongoose';
const foodSchema = new Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  imageUrl: String,
  rating: { type: Number, default: 4.5 },
  category: { type: String, index: true }
}, { timestamps: true });
foodSchema.index({ name: 'text', category: 1 });
export default model('Food', foodSchema);
