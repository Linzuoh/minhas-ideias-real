"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CharacterService_1 = require("../services/CharacterService");
const connection_1 = require("../database/connection");
// Mock the database
jest.mock('../database/connection', () => ({
    getDatabase: jest.fn(),
}));
const mockDb = {
    run: jest.fn(),
    get: jest.fn(),
    all: jest.fn(),
};
connection_1.getDatabase.mockResolvedValue(mockDb);
describe('CharacterService', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    describe('createCharacter', () => {
        it('should create character successfully', async () => {
            const data = {
                name: 'Test Character',
                race: 'Human',
                personality: {
                    traits: ['Brave'],
                    fears: ['Darkness'],
                    goals: ['Save the world'],
                    flaws: ['Stubborn'],
                },
                narrativeStyle: 'epic',
                generatedStory: 'Once upon a time...',
            };
            mockDb.run.mockResolvedValue({ lastID: 1 });
            mockDb.get.mockResolvedValue({
                id: 1,
                name: 'Test Character',
                race: 'Human',
                customRaceDescription: null,
                age: null,
                gender: null,
                class: null,
                personality: '["traits","here"]',
                narrativeStyle: 'epic',
                baseStory: null,
                generatedStory: 'Once upon a time...',
                createdAt: '2023-01-01T00:00:00.000Z',
            });
            const result = await CharacterService_1.CharacterService.createCharacter(data, 1);
            expect(mockDb.run).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO characters'), expect.any(Array));
            expect(result).toHaveProperty('id', 1);
            expect(result.name).toBe('Test Character');
        });
    });
    describe('getAllCharacters', () => {
        it('should return all characters', async () => {
            const mockRows = [
                {
                    id: 1,
                    name: 'Character 1',
                    race: 'Human',
                    personality: '["traits","here"]',
                    narrativeStyle: 'epic',
                    generatedStory: 'Story 1',
                    createdAt: '2023-01-01T00:00:00.000Z',
                },
            ];
            mockDb.all.mockResolvedValue(mockRows);
            const result = await CharacterService_1.CharacterService.getAllCharacters(1);
            expect(mockDb.all).toHaveBeenCalledWith('SELECT * FROM characters ORDER BY createdAt DESC');
            expect(result).toHaveLength(1);
            expect(result[0].name).toBe('Character 1');
        });
    });
});
