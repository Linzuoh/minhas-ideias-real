import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { CreateUserRequestSchema, LoginRequestSchema } from '../models/ValidationSchemas';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const validationResult = CreateUserRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res
          .status(400)
          .json({ error: 'Dados inválidos', details: validationResult.error.issues });
      }

      const data = validationResult.data;
      const user = await UserService.createUser(data);

      res.status(201).json({ user });
    } catch (error: unknown) {
      if (error instanceof Error && 'code' in error && error.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({ error: 'Usuário ou email já existe' });
      }
      console.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const validationResult = LoginRequestSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res
          .status(400)
          .json({ error: 'Dados inválidos', details: validationResult.error.issues });
      }

      const data = validationResult.data;
      const result = await UserService.authenticateUser(data);

      if (!result) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
      }

      res.json({ user: result.user, token: result.token });
    } catch (error) {
      console.error('Error logging in:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
