import rateLimit from 'express-rate-limit';

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function createAuthLimiter(maxAttempts) {
    return rateLimit({
        windowMs: WINDOW_MS,
        max: maxAttempts,
        standardHeaders: true,
        legacyHeaders: false,
        message: {
            status: 'fail',
            message: 'Too many attempts, please try again later',
        },
    });
}

export const limitLoginAttempts = createAuthLimiter(10);
export const limitRegistrationAttempts = createAuthLimiter(5);