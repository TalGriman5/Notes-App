import { Request, Response } from 'express';
import * as noteService from '../services/noteService';
import { DEFAULT_PAGE_LIMIT } from '../consts';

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
  const newNote = await noteService.createNote(req.body);
  res.status(201).json(newNote); 
};

// PUT /notes/:id
export const updateNoteById = async (req: Request, res: Response) => {
  const updatedNote = await noteService.updateNoteById(req.params.id as string, req.body);
  if (!updatedNote) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(200).json(updatedNote);
};

// PUT /notes/index/:index
export const updateNoteByIndex = async (req: Request, res: Response) => {
  const index = parseInt(req.params.i as string);
  if (isNaN(index) || index < 0) {
    return res.status(400).json({ error: 'Invalid index format' });
  }
  
  const updatedNote = await noteService.updateNoteByIndex(index, req.body);
  if (!updatedNote) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(200).json(updatedNote);
};

// DELETE /notes/:id
export const deleteNoteById = async (req: Request, res: Response) => {
  const deletedNote = await noteService.deleteNoteById(req.params.id as string);
  if (!deletedNote) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.status(204).send(); 
};

// DELETE /notes/index/:index
export const deleteNoteByIndex = async (req: Request, res: Response) => {
  const index = parseInt(req.params.i as string);
  if (isNaN(index) || index < 0) {
    return res.status(400).json({ error: 'Invalid index format' });
  }
  
  const deletedNote = await noteService.deleteNoteByIndex(index);
  if (!deletedNote) {
    return res.status(404).json({ error: 'Note not found' });
  }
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