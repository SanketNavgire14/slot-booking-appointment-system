import z from 'zod';

export const createServiceSchema = z.object({
    name: z.string().trim().min(2).max(80),
    specialist: z.string().trim().min(2).max(80),
    slotDurationMinutes: z.int().min(10).max(240).default(30),
    price: z.int().min(0).max(10000).default(500),
    totalslot: z.int().min(1).max(100).default(10)
}).strict();

export const updateServiceSchema = z.object({
    name: z.string().trim().min(2).max(80).optional(),
    specialist: z.string().trim().min(2).max(80).optional(),
    slotDurationMinutes: z.int().min(10).max(240).optional(),
    price: z.int().min(0).max(10000).optional(),
    totalslot: z.int().min(1).max(100).optional()
}).strict().refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided"
});

