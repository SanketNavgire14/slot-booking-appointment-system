import { email } from 'zod';
import prisma from '../config/database.js';
import { appError } from '../utils/appError.js';
import bcrypt from 'bcryptjs';

const userView = {
    id: true,
    name: true,
    email: true,
    role: true,
};

export const updateUser = async (userId, data) => {
    const updateData = { ...data };

    if (updateData.password) {
        const curent = await prisma.user.findUnique({ where: { id: userId } })
        if (!(await bcrypt.compare(oldpassword, newpassword))) {
            throw new appError("Old password is incorrect", 401)
        }
        updateData.password = await bcrypt.hash(data.password.newpassword, 9)
    }
    try {
        return await prisma.user.update({
            where: { id: userId },
            data: updateData,
            select: userView
        });
    } catch (error) {
        throw error;
    }
};

export const getAllUser = () => {
    return prisma.user.findMany({
        select: userView
    });
};

export const getUserById = async (id) => {
    const user = await prisma.user.findUnique({
        where: { id },
        select: userView
    });
    if (!user) throw new appError("User not found", 404);
    return user;
};

export const updateUserRole = async (id, data) => {
    try {
        const isAvalibale = await prisma.user.findUnique({
            where: { id: id }
        })
        if (!isAvalibale) {
            throw new appError("Invalid user or password")
        }
        const isTrue = await bcrypt.compare(prisma.user.password, data.password)
        if (!isTrue) {
            throw new appError("Invalid user or password")
        }
        const updateUserRole = await prisma.user.update({
            where: { id },
            data: { role },
            select: userView
        });

        return updateUserRole;

    } catch (error) {
        throw error;
    }
};

export const getUserAllSlot = async (userId) => {
    try {
        return await prisma.bookings.findMany({
            where: { id: userId.userId },
            select: {
                id: true,
                providerId: true,
                startTime: true,
                endTime: true,
                status: true
            }
        })
    } catch (error) {
        throw error
    }
}