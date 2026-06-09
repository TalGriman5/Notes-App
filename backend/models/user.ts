import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  username: string;
  passwordHash: string; // storing hash instead of plain password
}

const UserSchema: Schema = new Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  username: { 
    type: String, 
    required: true,
    unique: true 
  },
  passwordHash: { 
    type: String, 
    required: true 
  }
});

export default mongoose.model<IUser>('User', UserSchema);