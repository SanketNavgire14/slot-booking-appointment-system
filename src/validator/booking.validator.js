import z from 'zod';

export const bookAppointmentSchema = z.object({
    startTime: z.coerce.date()
}).strict();

export const appointmentStatus = z.object({
    status: z.enum(["CONFIRMED", "CANCELLED", "COMPLETED", "NO_SHOW"])
}).strict();

export const cancelAppointment = z.object({}).strict();