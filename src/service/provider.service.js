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
                totalslot: slot.totalslot,
            }
        });
    } catch (error) {
        throw error;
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

