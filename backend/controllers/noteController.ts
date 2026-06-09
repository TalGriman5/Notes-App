import { Request, Response } from 'express';
import { DEFAULT_PAGE_LIMIT } from '../consts';
import * as noteService from '../services/noteService';

// GET /notes?_page=X&_per_page=Y
export const getNotes = async (req: Request, res: Response) => {
  const page = parseInt(req.query._page as string) || 1;
  const limit = parseInt(req.query._per_page as string) || DEFAULT_PAGE_LIMIT; 
  
  const { notes, totalCount } = await noteService.getNotes(page, limit);
  
  res.setHeader('X-Total-Count', totalCount.toString());
  res.status(200).json(notes);
};

// GET /notes/:id
export const getNoteById = async (req: Request, res: Response) => {
  const note = await noteService.getNoteById(req.params.id as string);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' }); 
  }
  res.status(200).json(note); 
};

// GET /notes/index/:index
export const getNoteByIndex = async (req: Request, res: Response) => {
  const index = parseInt(req.params.i as string);
  if (isNaN(index) || index < 0) {
    return res.status(400).json({ error: 'Invalid index format' }); 
  }
  
  const note = await noteService.getNoteByIndex(index);
  if (!note) {
    return res.status(404).json({ error: 'Note not found at this index' });
  }
  res.status(200).json(note);
};

// POST /notes
export const createNote = async (req: Request, res: Response) => {
  // attach the user ID from the token to the note before saving
  const noteData = { 
    ...req.body,
    title: req.body.title || "New Note",
    user: req.user?.id 
  } as any;
  
  const newNote = await noteService.createNote(noteData);
  res.status(201).json(newNote); 
};

// PUT /notes/:id
export const updateNoteById = async (req: Request, res: Response) => {
  // first, get the note to check who owns it
  const note = await noteService.getNoteById(req.params.id as string);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  // make sure the logged-in user is the author of the note
  if (note.user?.toString() !== req.user?.id) {
    return res.status(401).json({ error: 'Unauthorized to edit this note' });
  }

  const updatedNote = await noteService.updateNoteById(req.params.id as string, req.body);
  res.status(200).json(updatedNote);
};

// PUT /notes/index/:index
export const updateNoteByIndex = async (req: Request, res: Response) => {
  const index = parseInt(req.params.i as string);
  if (isNaN(index) || index < 0) {
    return res.status(400).json({ error: 'Invalid index format' });
  }
  
  // authorization check for by-index
  const note = await noteService.getNoteByIndex(index);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  if (note.user?.toString() !== req.user?.id) {
    return res.status(401).json({ error: 'Unauthorized to edit this note' });
  }

  const updatedNote = await noteService.updateNoteByIndex(index, req.body);
  res.status(200).json(updatedNote);
};

// DELETE /notes/:id
export const deleteNoteById = async (req: Request, res: Response) => {
  // check ownership before deleting
  const note = await noteService.getNoteById(req.params.id as string);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  if (note.user?.toString() !== req.user?.id) {
    return res.status(401).json({ error: 'Unauthorized to delete this note' });
  }

  await noteService.deleteNoteById(req.params.id as string);
  res.status(204).send(); 
};

// DELETE /notes/index/:index
export const deleteNoteByIndex = async (req: Request, res: Response) => {
  const index = parseInt(req.params.i as string);
  if (isNaN(index) || index < 0) {
    return res.status(400).json({ error: 'Invalid index format' });
  }
  
  // check ownership before deleting
  const note = await noteService.getNoteByIndex(index);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  if (note.user?.toString() !== req.user?.id) {
    return res.status(401).json({ error: 'Unauthorized to delete this note' });
  }

  await noteService.deleteNoteByIndex(index);
  res.status(204).send();
};

// DELETE /notes (DEV mode only)
export const deleteAllNotes = async (req: Request, res: Response) => {
  if (process.env.NODE_ENV === 'dev') {
    await noteService.deleteAllNotes();
    return res.status(204).send();
  }
  res.status(403).json({ error: 'Forbidden: Can only delete all in dev mode' });
};

// GET /notes/filter?query=<q>
export const filterNotes = async (req: Request, res: Response) => {
  const query = req.query.query as string;
  
  if (!query) {
    return res.status(400).json({ error: 'query parameter is missing' });
  }

  const notes = await noteService.filterNotes(query);
  
  // readme requires this header
  res.setHeader('X-Total-Count', notes.length.toString());
  res.status(200).json(notes);
};