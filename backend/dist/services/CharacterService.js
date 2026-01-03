"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharacterService = void 0;
const connection_1 = require("../database/connection");
class CharacterService {
    static async createCharacter(data, userId) {
        const db = await (0, connection_1.getDatabase)();
        const personalityJson = JSON.stringify(data.personality);
        const result = await db.run(`INSERT INTO characters (userId, name, race, customRaceDescription, age, gender, class, personalityTraits, personalityFears, personalityGoals, personalityFlaws, narrativeStyle, baseStory, generatedStory)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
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
            'História gerada aqui...' // Placeholder, será substituído pelo AIService
        ]);
        const character = await this.getCharacterById(result.lastID);
        return character;
    }
    static async getAllCharacters(userId) {
        const db = await (0, connection_1.getDatabase)();
        const rows = await db.all('SELECT * FROM characters WHERE userId = ? ORDER BY createdAt DESC', [userId]);
        return rows.map((row) => this.mapRowToCharacter(row));
    }
    static async getCharacterById(id) {
        const db = await (0, connection_1.getDatabase)();
        const row = await db.get('SELECT * FROM characters WHERE id = ?', [id]);
        if (!row)
            return null;
        return this.mapRowToCharacter(row);
    }
    static async updateCharacterStory(id, generatedStory) {
        const db = await (0, connection_1.getDatabase)();
        await db.run('UPDATE characters SET generatedStory = ? WHERE id = ?', [generatedStory, id]);
    }
    static mapRowToCharacter(row) {
        return {
            id: row.id,
            name: row.name,
            race: row.race,
            customRaceDescription: row.customRaceDescription,
            age: row.age,
            gender: row.gender,
            class: row.class,
            personality: {
                traits: JSON.parse(row.personalityTraits || '[]'),
                fears: JSON.parse(row.personalityFears || '[]'),
                goals: JSON.parse(row.personalityGoals || '[]'),
                flaws: JSON.parse(row.personalityFlaws || '[]'),
            },
            narrativeStyle: row.narrativeStyle,
            baseStory: row.baseStory,
            generatedStory: row.generatedStory,
            createdAt: new Date(row.createdAt),
        };
    }
}
exports.CharacterService = CharacterService;
