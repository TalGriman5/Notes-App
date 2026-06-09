import { Router } from 'express';
import { completeAi } from '../controllers/aiController';
import { authenticate } from '../middlewares/auth';

const router = Router();

// only logged-in users can use the AI assistant
router.post('/complete', authenticate, completeAi);

export default router;