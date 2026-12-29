import { Query } from 'pg';
import prisma from '../config/database.js';
import { appError } from '../utils/appError.js';

export const creatSlotes = async (userId, slot) => {
    try {
        return await prisma.provider.create({
            data: {
                userId,
                name: slot.name,
                specialist: slot.specialist,
                slotDurationMinutes: slot.slotDurationMinutes,
                price: slot.price,
                totalslot: slot.totalslot
            }
        });
    } catch (error) {
        throw error;
    }
}

export const updateService = async (providerId, data) => {
    try {
        const updateData = { ...data };
        const isServiceAvalibal = await prisma.provider.findUnique({
            where: { id: providerId.id }
        })
        if (!isServiceAvalibal) { throw new appError("Service not found") }
        return await prisma.provider.update({
            where: { id: providerId.id },
            data: { updateData },
            select: {
                id: true,
                name: true,
                specialist: true,
                slotDurationMinutes: true,
                price: true,
                totalslot: true
            }
        })
    } catch (error) {
        throw error
    }
}

export const providerSlotList = async (providerId) => {
    try {
        return await prisma.bookings.findMany({
            where: {
                providerId,
                status: { not: ["CANCELLED", "NO_SHOW"] }
            },
            select: {
                userId: true,
                providerId: true,
                startTime: true,
                endTime: true,
                status: true
            }
        })

    } catch (error) {
        throw error;
    }
};

