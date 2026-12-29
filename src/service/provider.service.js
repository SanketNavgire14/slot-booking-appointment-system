import prisma from '../config/database.js';
import { appError } from '../utils/appError.js';

export const createService = async (userId, data) => {
    return prisma.provider.create({
        data: {
            userId,
            name: data.name,
            specialist: data.specialist,
            slotDurationMinutes: data.slotDurationMinutes,
            price: data.price,
            totalslot: data.totalslot
        }
    });
}

export const updateService = async (userId, updateData) => {
    const provider = await prisma.provider.findUnique({
        where: { userId }
    });
    if (!provider) {
        throw new appError("Service not found", 404)
    }
    return prisma.provider.update({
        where: { userId },
        data: updateData,
        select: {
            id: true,
            name: true,
            specialist: true,
            slotDurationMinutes: true,
            price: true,
            totalslot: true
        }
    });
}

export const listProviders = async () => {
    return prisma.provider.findMany({
        select: {
            id: true,
            name: true,
            specialist: true,
            price: true,
            slotDurationMinutes: true
        }
    });
}