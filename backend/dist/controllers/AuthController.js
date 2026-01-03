"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const UserService_1 = require("../services/UserService");
const ValidationSchemas_1 = require("../models/ValidationSchemas");
class AuthController {
    static async register(req, res) {
        try {
            const validationResult = ValidationSchemas_1.CreateUserRequestSchema.safeParse(req.body);
            if (!validationResult.success) {
                return res.status(400).json({ error: 'Dados inválidos', details: validationResult.error.issues });
            }
            const data = validationResult.data;
            const user = await UserService_1.UserService.createUser(data);
            res.status(201).json({ user });
        }
        catch (error) {
            if (error.code === 'SQLITE_CONSTRAINT') {
                return res.status(409).json({ error: 'Usuário ou email já existe' });
            }
            console.error('Error registering user:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    static async login(req, res) {
        try {
            const validationResult = ValidationSchemas_1.LoginRequestSchema.safeParse(req.body);
            if (!validationResult.success) {
                return res.status(400).json({ error: 'Dados inválidos', details: validationResult.error.issues });
            }
            const data = validationResult.data;
            const result = await UserService_1.UserService.authenticateUser(data);
            if (!result) {
                return res.status(401).json({ error: 'Credenciais inválidas' });
            }
            res.json({ user: result.user, token: result.token });
        }
        catch (error) {
            console.error('Error logging in:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}
exports.AuthController = AuthController;
