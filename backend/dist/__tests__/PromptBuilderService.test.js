"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PromptBuilderService_1 = require("../services/PromptBuilderService");
describe('PromptBuilderService', () => {
    it('should build prompt correctly', () => {
        const data = {
            name: 'Aragorn',
            race: 'Humano',
            customRaceDescription: '',
            age: 87,
            gender: 'Masculino',
            class: 'Guerreiro',
            personality: {
                traits: ['Corajoso', 'Líder'],
                fears: ['Perder amigos'],
                goals: ['Salvar o reino'],
                flaws: ['Teimoso'],
            },
            narrativeStyle: 'epic',
            baseStory: 'Era uma vez...',
        };
        const prompt = PromptBuilderService_1.PromptBuilderService.buildPrompt(data);
        expect(prompt).toContain('Nome: Aragorn');
        expect(prompt).toContain('Raça: Humano');
        expect(prompt).toContain('Idade: 87');
        expect(prompt).toContain('Gênero: Masculino');
        expect(prompt).toContain('Classe: Guerreiro');
        expect(prompt).toContain('Traços: Corajoso, Líder');
        expect(prompt).toContain('Estilo Narrativo: Histórias grandiosas, heróis lendários, batalhas épicas');
        expect(prompt).toContain('História Base: Era uma vez...');
    });
    it('should handle optional fields', () => {
        const data = {
            name: 'Elara',
            race: 'Elfo',
            customRaceDescription: 'Elfo da Floresta Antiga',
            personality: {
                traits: [],
                fears: [],
                goals: [],
                flaws: [],
            },
            narrativeStyle: 'dark',
        };
        const prompt = PromptBuilderService_1.PromptBuilderService.buildPrompt(data);
        expect(prompt).toContain('Raça: Elfo (Elfo da Floresta Antiga)');
        expect(prompt).toContain('Estilo Narrativo: Temas sombrios, intriga, traição, moralidade cinzenta');
    });
});
