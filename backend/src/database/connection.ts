import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database | null = null;

export const getDatabase = async (): Promise<Database> => {
  if (!db) {
    db = await open({
      filename: './database.db',
      driver: sqlite3.Database,
    });

    // Create tables if they don't exist
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS characters (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER NOT NULL,
        name TEXT NOT NULL,
        race TEXT NOT NULL,
        customRaceDescription TEXT,
        age INTEGER,
        gender TEXT,
        class TEXT,
        personalityTraits TEXT NOT NULL, -- JSON array
        personalityFears TEXT NOT NULL, -- JSON array
        personalityGoals TEXT NOT NULL, -- JSON array
        personalityFlaws TEXT NOT NULL, -- JSON array
        narrativeStyle TEXT NOT NULL,
        baseStory TEXT,
        generatedStory TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id)
      )
    `);
  }
  return db;
};
