import Note, { INote } from '../models/Note';

export const getNotes = async (page: number = 1, limit: number = 10) => {
  const skip = (page - 1) * limit; 
  
  const totalCount = await Note.countDocuments();
  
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

// filter notes for the AI tool calling
export const filterNotes = async (query: string) => {
  // $regex allows substring matching, $options: 'i' makes it case-insensitive
  const notes = await Note.find({ content: { $regex: query, $options: 'i' } })
    .sort({ _id: 1 }) // sort by id ascending = chronological order
    .limit(10);
  return notes;
};