import bcrypt from "bcryptjs";
import { prisma } from '../../config/prisma.js';
import type { RegisterInput } from './auth.schemas.js';

const SALT_ROUNDS = 12;

export async function registerUser(data: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
        where: {
            email: 
            data.email,
        },
    });

    if (existingUser) {
        throw new Error('Email já está cadastrado.');
    }

    const passwordHash = await bcrypt.hash(data.password, SALT_ROUNDS);

    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash,
        },
        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
        }
    });

    return user;
}
