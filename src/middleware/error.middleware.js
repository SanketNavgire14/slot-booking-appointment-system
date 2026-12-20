const prismaErrors = {
    P2002: {
        statusCode: 409,
        message: 'A record with that value already exists',
    },
    P2025: {
        statusCode: 404,
        message: 'Requested record not found',
    },
    P2003: {
        statusCode: 400,
        message: 'Invalid reference ID provided',
    },
};

export const errorMiddleware = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    let statusCode = Number(err?.statusCode) || 500;
    let message = err?.message || 'Internal Server Error';

    const prismaMapping = err?.code ? prismaErrors[err.code] : null;
    if (prismaMapping) {
        statusCode = prismaMapping.statusCode;
        message = prismaMapping.message;
    }

    const isServerError = statusCode >= 500;
    const isProduction = process.env.NODE_ENV === 'production';

    const payload = {
        status: isServerError ? 'error' : 'fail',
        message: isProduction && isServerError ? 'Something went wrong' : message,
    };

    if (!isProduction && isServerError && err?.stack) {
        payload.stack = err.stack;
    }

    return res.status(statusCode).json(payload);
};