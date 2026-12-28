import z from 'zod';

export const createServiceSchema = z.object({
    name: z.string().trim().min(2).max(80),
    specialist: z.string().trim().min(2).max(80),
    slotDurationMinutes: z.number().int().min(10).max(240).default(30),
    price: z.number().int().min(0).max(10000).default(500),
    totalslot: z.number().transform((value) => value.number())
}).strict();

export const updateServiceSchema = z.object({
    name: z.string().trim().min(2).max(80),
    specialist: z.string().trim().min(2).max(80),
    slotDurationMinutes: z.number().int().min(10).max(240).default(30),
    price: z.number().int().min(0).max(10000).default(500),
    totalslot: z.number().transform((value) => value.number())
}).strict();

