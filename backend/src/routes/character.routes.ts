import { Router } from 'express';
import { CharacterController } from '../controllers/CharacterController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.use(authenticateToken); // All character routes require authentication

router.post('/create', CharacterController.createCharacter);
router.get('/', CharacterController.getCharacters);
router.get('/:id', CharacterController.getCharacter);

export default router;
