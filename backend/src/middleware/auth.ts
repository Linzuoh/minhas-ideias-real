import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/UserService';

declare module 'express-serve-static-core' {
  interface Request {
    user?: { id: number; username: string; email: string };
  }
}

export const authenticateToken = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Token de acesso necessário' });
  }

  const decoded = UserService.verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ error: 'Token inválido' });
  }

  const user = await UserService.getUserById(decoded.userId);
  if (!user) {
    return res.status(403).json({ error: 'Usuário não encontrado' });
  }

  req.user = user;
  next();
};
