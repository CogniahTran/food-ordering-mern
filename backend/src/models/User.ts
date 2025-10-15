import { Schema, model } from 'mongoose';
import bcrypt from 'bcrypt';
const userSchema = new Schema({
  email: { type: String, unique: true },
  passwordHash: String,
  name: String,
  role: { type: String, default: 'user' }
});
userSchema.methods.checkPassword = function(pw: string){
  return bcrypt.compare(pw, this.passwordHash);
};
export default model('User', userSchema);
