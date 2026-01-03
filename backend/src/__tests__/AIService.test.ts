import { AIService } from '../services/AIService';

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

    (AIService.generateStory as jest.Mock).mockResolvedValue(mockStory);

    const result = await AIService.generateStory(mockPrompt);

    expect(AIService.generateStory).toHaveBeenCalledWith(mockPrompt);
    expect(result).toBe(mockStory);
  });
});
