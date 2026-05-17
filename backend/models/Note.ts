import mongoose, { Schema, Document } from 'mongoose';

// typescript interface to help us catch errors while coding
export interface INote extends Document {
  title: string;
  author: {
    name: string;
    email: string;
  } | null;
  content: string;
}

// the actual mongoose schema strictly following the README requirements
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
    default: null // the readme says author can be null
  },
  content: { 
    type: String, 
    required: true 
  }
});

// we use 'Note' but mongoose will automatically create a collection named 'notes'
export default mongoose.model<INote>('Note', NoteSchema);