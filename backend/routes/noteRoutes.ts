import { Router } from 'express';
import * as noteController from '../controllers/noteController';
import { validateNote } from '../middlewares/validateNote';

const router = Router();

// Specific routes first (so express doesn't confuse 'index' with an ':id') 
router.get('/index/:index', noteController.getNoteByIndex);
router.put('/index/:index', validateNote, noteController.updateNoteByIndex);
router.delete('/index/:index', noteController.deleteNoteByIndex);

// General routes 
router.get('/', noteController.getNotes);
router.post('/', validateNote, noteController.createNote);
router.delete('/', noteController.deleteAllNotes); // dev mode only

// ID routes last 
router.get('/:id', noteController.getNoteById);
router.put('/:id', validateNote, noteController.updateNoteById);
router.delete('/:id', noteController.deleteNoteById);

export default router;