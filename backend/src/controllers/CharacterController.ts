import { Request, Response } from 'express';
import { CharacterService } from '../services/CharacterService';
import { PromptBuilderService } from '../services/PromptBuilderService';
import { AIService } from '../services/AIService';
import {
  CreateCharacterRequestSchema,
  RegenerateStoryRequestSchema,
} from '../models/ValidationSchemas';

export class CharacterController {
  static async createCharacter(req: Request, res: Response) {
    try {
      const validationResult = CreateCharacterRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res
          .status(400)
          .json({ error: 'Dados inválidos', details: validationResult.error.issues });
      }

      const data = validationResult.data;
      const userId = req.user!.id;

      // Build prompt
      const prompt = PromptBuilderService.buildPrompt(data);

      // Generate story
      const generatedStory = await AIService.generateStory(prompt);

      // Create character with generated story
      const characterData = { ...data, generatedStory };
      const character = await CharacterService.createCharacter(characterData, userId);

      res.status(201).json({ character });
    } catch (error) {
      console.error('Error creating character:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getCharacters(req: Request, res: Response) {
    try {
      const userId = req.user!.id;
      const characters = await CharacterService.getAllCharacters(userId);
      res.json(characters);
    } catch (error) {
      console.error('Error fetching characters:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async getCharacter(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid ID' });
      }

      const character = await CharacterService.getCharacterById(id);
      if (!character) {
        return res.status(404).json({ error: 'Character not found' });
      }

      res.json(character);
    } catch (error) {
      console.error('Error fetching character:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async regenerateStory(req: Request, res: Response) {
    try {
      const validationResult = RegenerateStoryRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res
          .status(400)
          .json({ error: 'Dados inválidos', details: validationResult.error.issues });
      }

      const { id } = validationResult.data;

      const character = await CharacterService.getCharacterById(id);
      if (!character) {
        return res.status(404).json({ error: 'Character not found' });
      }

      // Rebuild prompt
      const prompt = PromptBuilderService.buildPrompt({
        name: character.name,
        race: character.race,
        customRaceDescription: character.customRaceDescription,
        age: character.age,
        gender: character.gender,
        class: character.class,
        personality: character.personality,
        narrativeStyle: character.narrativeStyle,
        baseStory: character.baseStory,
      });

      // Generate new story
      const newStory = await AIService.generateStory(prompt);

      // Update character
      await CharacterService.updateCharacterStory(id, newStory);

      // Return updated character
      const updatedCharacter = await CharacterService.getCharacterById(id);
      res.json(updatedCharacter);
    } catch (error) {
      console.error('Error regenerating story:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
