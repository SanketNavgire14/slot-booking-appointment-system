import prisma from '../config/dataBase.js';
import { appError } from '../utils/appError.js';

const bookingView = {
    id: true,
    providerId: true,
    userId: true,
    startTime: true,
    endTime: true,
    status: true
};

export const bookAppointment = async (userId, providerId, startTime) => {
    if (startTime <= new Date()) {
        throw new appError('Appointment must be in the future', 429);
    }

    return prisma.$transaction(async (tx) => {

        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`user:${userId}`}))`;
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${providerId}))`;

        const provider = await tx.provider.findUnique({
            where: {
                id: providerId
            }
        });
        if (!provider || !provider.available) {
            throw new appError('Provider is unavailable', 404);
        }

        const endTime = new Date(startTime.getTime() + provider.slotDurationMinutes * 60_000);
        const activeBookings = await tx.bookings.count({
            where: {
                userId,
                status: { in: ['PENDING', 'CONFIRMED'] }
            }
        });

        if (activeBookings >= 10) {
            throw new appError('Active booking limit reached', 429);
        }

        const conflict = await tx.bookings.findFirst({
            where: {
                providerId,
                status: { not: 'CANCELLED' },
                startTime: { lt: endTime },
                endTime: { gt: startTime }
            },
            select: { id: true }
        });
        if (conflict) {
            throw new appError('Requested time overlaps an existing appointment', 429);
        }

        return tx.bookings.create({
            data: {
                userId,
                providerId,
                startTime,
                endTime,
                status: 'PENDING'
            },
            select: bookingView
        });
    }, { isolationLevel: 'ReadCommitted', timeout: 10_000 });
};

export const appointmentStatus = async (providerUserId, bookingId, status) => {

    const booking = await prisma.bookings.findFirst({
        where: {
            id: bookingId,
            provider: { is: { userId: providerUserId } }
        }
    });
    if (!booking) {
        throw new appError('Appointment not found', 404);
    }

    let allowed = false
    if (booking.status === 'PENDING' && status === 'CONFIRMED') {
        allowed = true
    }
    if (booking.status === 'PENDING' && status === 'CANCELLED') {
        allowed = true
    }
    if (booking.status === 'CONFIRMED' && (status === 'COMPLETED' || status === 'NO_SHOW')) {
        allowed = true
    }
    if (!allowed) {
        throw new appError('Invalid appointment status transition', 400);
    }

    const result = await prisma.bookings.updateMany({
        where: {
            id: bookingId,
            status: booking.status
        },
        data: {
            status
        }
    });
    if (result.count !== 1) {
        throw new appError('Appointment was modified, reload and retry', 422);
    }
    return prisma.bookings.findUnique({
        where: {
            id: bookingId
        },
        select: bookingView
    });
};

export const cancelBooking = async (userId, bookingId) => {

    const booking = await prisma.bookings.findFirst({
        where: {
            id: bookingId,
            userId
        }
    });
    if (!booking) {
        throw new appError('Appointment not found', 404);
    }
    if (!['PENDING', 'CONFIRMED'].includes(booking.status)) {
        throw new appError('This appointment cannot be cancelled', 400);
    }

    const result = await prisma.bookings.updateMany({
        where: {
            id: bookingId,
            userId,
            status: booking.status
        },
        data: {
            status: 'CANCELLED'
        }
    });
    if (result.count !== 1) {
        throw new appError('Appointment was modified; reload and retry', 422);
    }
    return prisma.bookings.findUnique({
        where: { id: bookingId },
        select: bookingView
    });
};


export const userBookings = async (data) => {
    return await prisma.bookings.findMany({
        where: { id: data.userId },
        select: {
            id: true,
            userId: true,
            providerId: true,
            startTime: true,
            endTime: true,
            status: true,
            avalibale: true
        }
    })

}

export const bookSlot = async () => {
    return prisma.bookings.findMany({
        select: {
            id: true,
            userId: true,
            startTime: true,
            endTime: true,
            status: true
        }
    })
}