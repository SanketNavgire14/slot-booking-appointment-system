import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import prisma from '../config/database.js';
import env from '../config/env.js';
import { appError } from '../utils/appError.js';


const generateToken = (user) => {
    return jwt.sign({ id: user.id }, env.JWT_SECRET, {
        expiresIn: env.EXPIRE_IN,
        algorithm: 'HS256',
        issuer: 'appointment-system',
        audience: 'appointment-system-api'
    });
}

export const registerUser = async (data) => {
    const isExister = await prisma.user.findUnique({
        where: {
            email: data.email
        }
    })
    if (isExister) {
        throw new appError("Email already exists", 409)
    }

    const hashedPassword = await bcrypt.hash(data.password, 12)
    const createdUser = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashedPassword
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    })
    return { user: createdUser, token: generateToken(createdUser) }
}

export const loginUser = async (data) => {
    const user = await prisma.user.findUnique({
        where: {
            email: data.email
        },
        select: {
            id: true,
            name: true,
            email: true,
            password: true,
            role: true
        }
    })
    if (!user) {
        throw new appError("Invalid email or password", 401)
    }

    const passwordVerify = await bcrypt.compare(data.password, user.password);
    if (!passwordVerify) {
        throw new appError("Invalid email or password", 401)
    }

    const token = generateToken(user)
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        },

        token
    }
}