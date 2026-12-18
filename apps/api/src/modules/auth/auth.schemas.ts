import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'O nome deve ter pelo menos dois caracteres.')
    .max(100, 'O nome deve ter no máximo 100 caracteres.'),

  email: z
    .string()
    .trim()
    .pipe(z.email({ error: 'Informe um email válido' }))
    .transform((email) => email.toLowerCase()),

  password: z
    .string()
    .min(8, 'A senha deve ter pelo menos 8 caracteres.')
    .max(72, 'A senha deve ter no máximo 72 caracteres.'),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .pipe(z.email({ error: 'Informe um email válido' }))
    .transform((email) => email.toLowerCase()),

  password: z.string().min(1, 'A senha é obrigatória.'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type loginInput = z.infer<typeof loginSchema>;
