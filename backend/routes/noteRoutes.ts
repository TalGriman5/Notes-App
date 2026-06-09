import { Router } from 'express';
import * as noteController from '../controllers/noteController';
import { authenticate } from '../middlewares/auth'; // auth middleware
import { validateNote } from '../middlewares/validateNote';

const router = Router();

// Specific routes first (so express doesn't confuse 'index' with an ':id') 
router.get('/by-index/:i', noteController.getNoteByIndex);
// only logged-in users can update/delete, and they must pass authentication first
router.put('/by-index/:i', authenticate, validateNote, noteController.updateNoteByIndex);
router.delete('/by-index/:i', authenticate, noteController.deleteNoteByIndex);

// General routes 
router.get('/', noteController.getNotes);
// must be authenticated to create a note
router.post('/', authenticate, validateNote, noteController.createNote);
router.delete('/', noteController.deleteAllNotes); // dev mode only

// ID routes last 
router.get('/:id', noteController.getNoteById);
// protect update and delete
router.put('/:id', authenticate, validateNote, noteController.updateNoteById);
router.delete('/:id', authenticate, noteController.deleteNoteById);

export default router;