"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharacterController = void 0;
const CharacterService_1 = require("../services/CharacterService");
const PromptBuilderService_1 = require("../services/PromptBuilderService");
const AIService_1 = require("../services/AIService");
const ValidationSchemas_1 = require("../models/ValidationSchemas");
class CharacterController {
    static async createCharacter(req, res) {
        try {
            const validationResult = ValidationSchemas_1.CreateCharacterRequestSchema.safeParse(req.body);
            if (!validationResult.success) {
                return res.status(400).json({ error: 'Dados inválidos', details: validationResult.error.issues });
            }
            const data = validationResult.data;
            const userId = req.user.id;
            // Build prompt
            const prompt = PromptBuilderService_1.PromptBuilderService.buildPrompt(data);
            // Generate story
            const generatedStory = await AIService_1.AIService.generateStory(prompt);
            // Create character with generated story
            const characterData = { ...data, generatedStory };
            const character = await CharacterService_1.CharacterService.createCharacter(characterData, userId);
            res.status(201).json({ character });
        }
        catch (error) {
            console.error('Error creating character:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async getCharacters(req, res) {
        try {
            const userId = req.user.id;
            const characters = await CharacterService_1.CharacterService.getAllCharacters(userId);
            res.json(characters);
        }
        catch (error) {
            console.error('Error fetching characters:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async getCharacter(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(400).json({ error: 'Invalid ID' });
            }
            const character = await CharacterService_1.CharacterService.getCharacterById(id);
            if (!character) {
                return res.status(404).json({ error: 'Character not found' });
            }
            res.json(character);
        }
        catch (error) {
            console.error('Error fetching character:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async regenerateStory(req, res) {
        try {
            const validationResult = ValidationSchemas_1.RegenerateStoryRequestSchema.safeParse(req.body);
            if (!validationResult.success) {
                return res.status(400).json({ error: 'Dados inválidos', details: validationResult.error.issues });
            }
            const { id } = validationResult.data;
            const character = await CharacterService_1.CharacterService.getCharacterById(id);
            if (!character) {
                return res.status(404).json({ error: 'Character not found' });
            }
            // Rebuild prompt
            const prompt = PromptBuilderService_1.PromptBuilderService.buildPrompt({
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
            const newStory = await AIService_1.AIService.generateStory(prompt);
            // Update character
            await CharacterService_1.CharacterService.updateCharacterStory(id, newStory);
            // Return updated character
            const updatedCharacter = await CharacterService_1.CharacterService.getCharacterById(id);
            res.json(updatedCharacter);
        }
        catch (error) {
            console.error('Error regenerating story:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.CharacterController = CharacterController;
