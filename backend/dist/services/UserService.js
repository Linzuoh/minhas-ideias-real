"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const connection_1 = require("../database/connection");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
class UserService {
    static async createUser(data) {
        const db = await (0, connection_1.getDatabase)();
        const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
        const result = await db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [data.username, data.email, hashedPassword]);
        return {
            id: result.lastID,
            username: data.username,
            email: data.email,
            createdAt: new Date(),
        };
    }
    static async authenticateUser(data) {
        const db = await (0, connection_1.getDatabase)();
        const row = await db.get('SELECT * FROM users WHERE email = ?', [data.email]);
        if (!row)
            return null;
        const isValidPassword = await bcrypt_1.default.compare(data.password, row.password);
        if (!isValidPassword)
            return null;
        const user = {
            id: row.id,
            username: row.username,
            email: row.email,
            createdAt: new Date(row.createdAt),
        };
        const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
        return { user, token };
    }
    static async getUserById(id) {
        const db = await (0, connection_1.getDatabase)();
        const row = await db.get('SELECT id, username, email, createdAt FROM users WHERE id = ?', [id]);
        if (!row)
            return null;
        return {
            id: row.id,
            username: row.username,
            email: row.email,
            createdAt: new Date(row.createdAt),
        };
    }
    static verifyToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, JWT_SECRET);
        }
        catch {
            return null;
        }
    }
}
exports.UserService = UserService;
