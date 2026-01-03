import { z } from 'zod';

export const CreateCharacterRequestSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  race: z.string().min(1, 'Raça é obrigatória'),
  customRaceDescription: z.string().optional(),
  age: z.number().int().positive().optional(),
  gender: z.string().optional(),
  class: z.string().optional(),
  personality: z.object({
    traits: z.array(z.string()),
    fears: z.array(z.string()),
    goals: z.array(z.string()),
    flaws: z.array(z.string()),
  }),
  narrativeStyle: z.string().min(1, 'Estilo narrativo é obrigatório'),
  baseStory: z.string().optional(),
});

export const RegenerateStoryRequestSchema = z.object({
  id: z.number().int().positive('ID deve ser um número positivo'),
});

export const CreateUserRequestSchema = z.object({
  username: z.string().min(3, 'Nome de usuário deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export const LoginRequestSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

export type CreateCharacterRequest = z.infer<typeof CreateCharacterRequestSchema>;
export type RegenerateStoryRequest = z.infer<typeof RegenerateStoryRequestSchema>;
export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>;
export type LoginRequest = z.infer<typeof LoginRequestSchema>;
