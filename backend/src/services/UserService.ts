import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { getDatabase } from '../database/connection';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export class UserService {
  static async createUser(data: CreateUserRequest): Promise<User> {
    const db = await getDatabase();

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const result = await db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [
      data.username,
      data.email,
      hashedPassword,
    ]);

    return {
      id: result.lastID!,
      username: data.username,
      email: data.email,
      createdAt: new Date(),
    };
  }

  static async authenticateUser(data: LoginRequest): Promise<{ user: User; token: string } | null> {
    const db = await getDatabase();

    const row = await db.get('SELECT * FROM users WHERE email = ?', [data.email]);
    if (!row) return null;

    const isValidPassword = await bcrypt.compare(data.password, row.password);
    if (!isValidPassword) return null;

    const user: User = {
      id: row.id,
      username: row.username,
      email: row.email,
      createdAt: new Date(row.createdAt),
    };

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

    return { user, token };
  }

  static async getUserById(id: number): Promise<User | null> {
    const db = await getDatabase();
    const row = await db.get('SELECT id, username, email, createdAt FROM users WHERE id = ?', [id]);

    if (!row) return null;

    return {
      id: row.id,
      username: row.username,
      email: row.email,
      createdAt: new Date(row.createdAt),
    };
  }

  static verifyToken(token: string): { userId: number } | null {
    try {
      return jwt.verify(token, JWT_SECRET) as { userId: number };
    } catch {
      return null;
    }
  }
}
