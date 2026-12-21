import prisma from '../config/dataBase.js';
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
                available: true
            }
        });
    } catch (error) {
        if (error.code === "P2002") {
            throw new appError("Provider profile already exists", 409);
        }
        if (error.code === "P2003") {
            throw new appError("User not found", 404);
        }
        throw error;
    }
}

export const providerList = async (data) => {
    try {
        const list = await prisma.bookings.findMany({
            where: {
                providerId,
                status: { not: "CANCELLED" }
            },
            select: {
                userId: true,
                providerId: true,
                startTime: true,
                endTime: true,
                status: true
            }
        })

        await prisma.bookings.findUnique({
            where: { providerId: data.providerId },
            select: { avalibale: true }
        })

        const convertTo = Number(prisma.bookings.totalslot ?? 0);
        const totaluser = list.length;
        const avalibaleSlot = Math.max(0, convertTo - totaluser)

        if (avalibaleSlot === 0) {
            return {
                slot: 0,
                available: false,
                message: "slot not avalibale"
            }
        }

    } catch (error) {
        throw error
    }
}

