import z from 'zod';

export const updateProfileSchema = z.object({
    name: z.string().trim().min(2).max(80).optional(),
    email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()).optional(),
    password: z.object({
        oldpassword: z.string().min(8).max(72),
        newpassword: z.string().min(8).max(72)
    })
}).strict()

export const updateUserRoleSchema = z.object({
    email:z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
    password: z.string().min(8).max(72),
    role: z.enum(["USER", "PROVIDER"])
}).strict();

