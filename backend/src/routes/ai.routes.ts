import { Router } from 'express';
import { AIController } from '../controllers/AIController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken); // All AI routes require authentication

router.post('/regenerate', AIController.regenerateStory);

export default router;
