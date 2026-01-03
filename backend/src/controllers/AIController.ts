import { Request, Response } from 'express';
import { CharacterController } from './CharacterController';

// For now, regeneration is handled in CharacterController
// This can be expanded for other AI operations

export class AIController {
  static async regenerateStory(req: Request, res: Response) {
    return CharacterController.regenerateStory(req, res);
  }
}
