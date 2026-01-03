"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDatabase = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const sqlite_1 = require("sqlite");
let db = null;
const getDatabase = async () => {
    if (!db) {
        db = await (0, sqlite_1.open)({
            filename: './database.db',
            driver: sqlite3_1.default.Database,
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
exports.getDatabase = getDatabase;
