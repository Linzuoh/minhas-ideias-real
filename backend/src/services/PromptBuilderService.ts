import { CreateCharacterRequest } from '../models/CharacterModel';

export class PromptBuilderService {
  static buildPrompt(data: CreateCharacterRequest): string {
    const basePrompt = `Você é um escritor profissional de RPG narrativo. Gere uma história imersiva, coerente e profunda, respeitando rigorosamente as informações fornecidas.

Personagem:
- Nome: ${data.name}
- Raça: ${data.race}${data.customRaceDescription ? ` (${data.customRaceDescription})` : ''}
${data.age ? `- Idade: ${data.age}` : ''}
${data.gender ? `- Gênero: ${data.gender}` : ''}
${data.class ? `- Classe: ${data.class}` : ''}

Personalidade:
- Traços: ${data.personality.traits.join(', ')}
- Medos: ${data.personality.fears.join(', ')}
- Metas: ${data.personality.goals.join(', ')}
- Defeitos: ${data.personality.flaws.join(', ')}

Estilo Narrativo: ${this.getStyleDescription(data.narrativeStyle)}
${data.baseStory ? `História Base: ${data.baseStory}` : ''}

Gere uma história completa e envolvente baseada nestas informações.`;

    return basePrompt;
  }

  private static getStyleDescription(style: string): string {
    const descriptions: { [key: string]: string } = {
      epic: 'Histórias grandiosas, heróis lendários, batalhas épicas',
      dark: 'Temas sombrios, intriga, traição, moralidade cinzenta',
      fantasy: 'Mundos mágicos, aventuras tradicionais, elementos clássicos de fantasia',
      modern: 'Elementos contemporâneos em mundos fantásticos, fusão de gêneros',
      lyrical: 'Linguagem poética, descritiva, foco em atmosfera e emoção',
      gritty: 'Foco em detalhes mundanos, consequências realistas, dureza',
    };

    return descriptions[style] || style;
  }
}
