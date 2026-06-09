import { Router } from 'express';
import * as noteController from '../controllers/noteController';
import { authenticate } from '../middlewares/auth';
import { validateNote } from '../middlewares/validateNote';

const router = Router();

// public filter route (must come before /:id)
router.get('/filter', noteController.filterNotes);

// Specific routes first 
router.get('/by-index/:i', noteController.getNoteByIndex);
router.put('/by-index/:i', authenticate, validateNote, noteController.updateNoteByIndex);
router.delete('/by-index/:i', authenticate, noteController.deleteNoteByIndex);

// General routes 
router.get('/', noteController.getNotes);
router.post('/', authenticate, validateNote, noteController.createNote);
router.delete('/', noteController.deleteAllNotes); 

// ID routes last 
router.get('/:id', noteController.getNoteById);
router.put('/:id', authenticate, validateNote, noteController.updateNoteById);
router.delete('/:id', authenticate, noteController.deleteNoteById);

export default router;