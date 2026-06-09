import mongoose, { Schema, Document, Types } from 'mongoose';

export interface INote extends Document {
  title: string;
  author: {
    name: string;
    email: string;
  } | null;
  content: string;
  user: Types.ObjectId;
}

const NoteSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  author: {
    type: {
      name: { type: String, required: true },
      email: { type: String, required: true }
    },
    default: null
  },
  content: { 
    type: String, 
    required: true 
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

export default mongoose.model<INote>('Note', NoteSchema);