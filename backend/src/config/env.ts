import 'dotenv/config';
export const env = {
  PORT: process.env.PORT || '4000',
  MONGO_URI: process.env.MONGO_URI || 'mongodb://localhost:27017/food_ordering',
  JWT_SECRET: process.env.JWT_SECRET || 'change_me',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*'
};
