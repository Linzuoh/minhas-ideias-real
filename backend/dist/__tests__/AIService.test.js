"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AIService_1 = require("../services/AIService");
// Mock the AIService
jest.mock('../services/AIService', () => ({
    AIService: {
        generateStory: jest.fn(),
    },
}));
describe('AIService Mock', () => {
    it('should mock generateStory', async () => {
        const mockPrompt = 'Test prompt';
        const mockStory = 'Generated story';
        AIService_1.AIService.generateStory.mockResolvedValue(mockStory);
        const result = await AIService_1.AIService.generateStory(mockPrompt);
        expect(AIService_1.AIService.generateStory).toHaveBeenCalledWith(mockPrompt);
        expect(result).toBe(mockStory);
    });
});
