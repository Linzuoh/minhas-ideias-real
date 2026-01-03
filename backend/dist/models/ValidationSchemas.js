"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginRequestSchema = exports.CreateUserRequestSchema = exports.RegenerateStoryRequestSchema = exports.CreateCharacterRequestSchema = void 0;
const zod_1 = require("zod");
exports.CreateCharacterRequestSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Nome é obrigatório'),
    race: zod_1.z.string().min(1, 'Raça é obrigatória'),
    customRaceDescription: zod_1.z.string().optional(),
    age: zod_1.z.number().int().positive().optional(),
    gender: zod_1.z.string().optional(),
    class: zod_1.z.string().optional(),
    personality: zod_1.z.object({
        traits: zod_1.z.array(zod_1.z.string()),
        fears: zod_1.z.array(zod_1.z.string()),
        goals: zod_1.z.array(zod_1.z.string()),
        flaws: zod_1.z.array(zod_1.z.string()),
    }),
    narrativeStyle: zod_1.z.string().min(1, 'Estilo narrativo é obrigatório'),
    baseStory: zod_1.z.string().optional(),
});
exports.RegenerateStoryRequestSchema = zod_1.z.object({
    id: zod_1.z.number().int().positive('ID deve ser um número positivo'),
});
exports.CreateUserRequestSchema = zod_1.z.object({
    username: zod_1.z.string().min(3, 'Nome de usuário deve ter pelo menos 3 caracteres'),
    email: zod_1.z.string().email('Email inválido'),
    password: zod_1.z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});
exports.LoginRequestSchema = zod_1.z.object({
    email: zod_1.z.string().email('Email inválido'),
    password: zod_1.z.string().min(1, 'Senha é obrigatória'),
});
