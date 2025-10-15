import Food from './models/Food.js';
import User from './models/User.js';
import bcrypt from 'bcrypt';
import { connectDB } from './db.js';
import { env } from './config/env.js';
import 'dotenv/config';

(async ()=>{
  await connectDB(env.MONGO_URI);

  await Food.deleteMany({});
  await Food.insertMany([
    { name: 'Phở bò', price: 45000, category: 'Vietnamese', imageUrl:'/img/pho.jpg' },
    { name: 'Cơm tấm', price: 40000, category: 'Vietnamese', imageUrl:'/img/comtam.jpg' },
    { name: 'Trà sữa', price: 30000, category: 'Drink', imageUrl:'/img/trasua.jpg' }
  ]);

  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const passwordHash = await bcrypt.hash(password, 10);
  const exists = await User.findOne({ email });
  if (!exists) {
    await User.create({ email, passwordHash, name: 'Admin', role: 'admin' });
    console.log('Created admin:', email, '/', password);
  } else {
    console.log('Admin exists:', email);
  }

  console.log('Seeded!');
  process.exit(0);
})();
