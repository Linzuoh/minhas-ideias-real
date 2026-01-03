import { getDatabase } from '../database/connection';
import { Character, CreateCharacterRequest } from '../models/CharacterModel';
interface CharacterRow {
  id: number;
  userId: number;
  name: string;
  race: string;
  customRaceDescription: string | null;
  age: number | null;
  gender: string | null;
  class: string | null;
  personalityTraits: string;
  personalityFears: string;
  personalityGoals: string;
  personalityFlaws: string;
  narrativeStyle: string;
  baseStory: string | null;
  generatedStory: string;
  createdAt: string;
}
export class CharacterService {
  static async createCharacter(data: CreateCharacterRequest, userId: number): Promise<Character> {
    const db = await getDatabase();

    const result = await db.run(
      `INSERT INTO characters (userId, name, race, customRaceDescription, age, gender, class, personalityTraits, personalityFears, personalityGoals, personalityFlaws, narrativeStyle, baseStory, generatedStory)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        data.name,
        data.race,
        data.customRaceDescription || null,
        data.age || null,
        data.gender || null,
        data.class || null,
        JSON.stringify(data.personality.traits),
        JSON.stringify(data.personality.fears),
        JSON.stringify(data.personality.goals),
        JSON.stringify(data.personality.flaws),
        data.narrativeStyle,
        data.baseStory || null,
        'História gerada aqui...', // Placeholder, será substituído pelo AIService
      ]
    );

    const character = await this.getCharacterById(result.lastID!);
    return character!;
  }

  static async getAllCharacters(userId: number): Promise<Character[]> {
    const db = await getDatabase();
    const rows = await db.all('SELECT * FROM characters WHERE userId = ? ORDER BY createdAt DESC', [
      userId,
    ]);

    return rows.map((row: CharacterRow) => this.mapRowToCharacter(row));
  }

  static async getCharacterById(id: number): Promise<Character | null> {
    const db = await getDatabase();
    const row = await db.get('SELECT * FROM characters WHERE id = ?', [id]);

    if (!row) return null;

    return this.mapRowToCharacter(row);
  }

  static async updateCharacterStory(id: number, generatedStory: string): Promise<void> {
    const db = await getDatabase();
    await db.run('UPDATE characters SET generatedStory = ? WHERE id = ?', [generatedStory, id]);
  }

  private static mapRowToCharacter(row: CharacterRow): Character {
    return {
      id: row.id,
      name: row.name,
      race: row.race,
      customRaceDescription: row.customRaceDescription || undefined,
      age: row.age || undefined,
      gender: row.gender || undefined,
      class: row.class || undefined,
      personality: {
        traits: JSON.parse(row.personalityTraits || '[]'),
        fears: JSON.parse(row.personalityFears || '[]'),
        goals: JSON.parse(row.personalityGoals || '[]'),
        flaws: JSON.parse(row.personalityFlaws || '[]'),
      },
      narrativeStyle: row.narrativeStyle,
      baseStory: row.baseStory || undefined,
      generatedStory: row.generatedStory,
      createdAt: new Date(row.createdAt),
    };
  }
}
