"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIService = void 0;
class AIService {
    static async generateStory(prompt) {
        // Mock implementation - in a real app, this would call an AI API like OpenAI
        console.log('Generating story with prompt:', prompt);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        // Return a mock story based on the prompt
        return `Em um mundo de magia e mistério, ${prompt.includes('Nome:') ? prompt.split('Nome: ')[1].split('\n')[0] : 'o herói'} emerge como uma figura lendária.

Sua jornada começa em uma vila pacata, onde os primeiros sinais de seu destino se manifestam. Com ${prompt.includes('Raça:') ? prompt.split('Raça: ')[1].split('\n')[0] : 'sua raça única'}, ele enfrenta desafios que testam sua coragem e astúcia.

Ao longo da narrativa, temas de ${prompt.includes('Estilo Narrativo:') ? prompt.split('Estilo Narrativo: ')[1].split('\n')[0].toLowerCase() : 'aventura épica'} permeiam cada página, criando uma tapeçaria rica de emoções e descobertas.

O clímax chega quando ${prompt.includes('Nome:') ? prompt.split('Nome: ')[1].split('\n')[0] : 'o protagonista'} confronta seus medos mais profundos, emergindo transformado e pronto para novas aventuras.`;
    }
}
exports.AIService = AIService;
