import jwt from 'jsonwebtoken'
import env from '../config/env.js';
import prisma from '../config/database.js';
import { appError } from '../utils/appError.js';
export const protect = async (req, res, next) => {
    try {
        const authHeader = req.get("authorization");
        if (!authHeader?.startsWith("Bearer ")) {
            throw new appError("Authentication required", 403)
        }
        const token = authHeader.split(" ")[1];
        let decoded;

        try {
            decoded = jwt.verify(token, env.JWT_SECRET, {
                algorithms: ["HS256"],
                issuer: 'appointment-system',
                audience: 'appointment-system-api'
            });
        } catch (error) {
            throw new appError("Invalid or expired token", 401)
        }

        const user = await prisma.user.findUnique({
            where: {
                id: decoded.id
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true
            }
        })
        if (!user) {
            throw new appError("Invalid or expired token", 401)
        }
        req.user = user
        next()

    } catch (error) {
        next(error)
    }
}