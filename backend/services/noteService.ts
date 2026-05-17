import Note, { INote } from '../models/Note';

// get notes with pagination (max 10) and total count for the frontend header
export const getNotes = async (page: number = 1) => {
  const limit = 10;
  // if page is 1, skip 0. if page is 2, skip 10, etc.
  const skip = (page - 1) * limit; 
  
  // we need the total count so the frontend knows how many pages to render
  const totalCount = await Note.countDocuments();
  
  // fetching exactly as the README instructed: sorted by newest first
  const notes = await Note.find()
    .sort({ _id: -1 })
    .skip(skip)
    .limit(limit);

  return { notes, totalCount };
};

// get a single note by its mongo _id
export const getNoteById = async (id: string) => {
  return await Note.findById(id);
};

// get a note by its array index (treating the db like a sorted array)
export const getNoteByIndex = async (index: number) => {
  // skip 'index' items and just take the 1 that comes right after
  const note = await Note.find().sort({ _id: -1 }).skip(index).limit(1);
  return note[0] || null; // find returns an array, so we return the first item or null
};

// create a new note
export const createNote = async (noteData: Partial<INote>) => {
  const newNote = new Note(noteData);
  return await newNote.save();
};

// update by mongo _id
export const updateNoteById = async (id: string, updateData: Partial<INote>) => {
  // { new: true } makes sure we get the updated note back, not the old one
  return await Note.findByIdAndUpdate(id, updateData, { new: true });
};

// delete by mongo _id
export const deleteNoteById = async (id: string) => {
  return await Note.findByIdAndDelete(id);
};

// update by index
export const updateNoteByIndex = async (index: number, updateData: Partial<INote>) => {
  const note = await getNoteByIndex(index);
  if (!note) return null;
  return await Note.findByIdAndUpdate(note._id, updateData, { new: true });
};

// delete by index
export const deleteNoteByIndex = async (index: number) => {
  const note = await getNoteByIndex(index);
  if (!note) return null;
  return await Note.findByIdAndDelete(note._id);
};

// dev mode only - delete all notes (requested in the README)
export const deleteAllNotes = async () => {
  return await Note.deleteMany({});
};