"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateToken = void 0;
const UserService_1 = require("../services/UserService");
const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    if (!token) {
        return res.status(401).json({ error: 'Token de acesso necessário' });
    }
    const decoded = UserService_1.UserService.verifyToken(token);
    if (!decoded) {
        return res.status(403).json({ error: 'Token inválido' });
    }
    const user = await UserService_1.UserService.getUserById(decoded.userId);
    if (!user) {
        return res.status(403).json({ error: 'Usuário não encontrado' });
    }
    req.user = user;
    next();
};
exports.authenticateToken = authenticateToken;
