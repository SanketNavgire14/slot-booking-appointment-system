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

