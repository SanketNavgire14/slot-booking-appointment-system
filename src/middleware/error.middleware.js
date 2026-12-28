const PRISMA_ERRORS = {
    P2002: {
        statusCode: 409,
        message: 'A record with that value already exists'
    },
    P2025: {
        statusCode: 404,
        message: 'Requested record not found'
    },
    P2003: {
        statusCode: 400,
        message: 'Invalid reference ID provided'
    },
};

export const errorMiddleware = (err, req, res, next) => {
    if (res.headersSent) return next(err);

    let error = err;
    if (typeof err === 'string') {
        error = { message: err };
    } else if (!err || typeof err !== 'object') {
        error = {};
    }

    let statusCode = Number(error.statusCode) || 500;
    let message = error.message || 'Internal Server Error';

    const prismaError = PRISMA_ERRORS[error.code];
    if (prismaError) {
        statusCode = prismaError.statusCode;
        message = prismaError.message;
    }

    const isServerError = statusCode >= 500;

    const payload = {
        status: isServerError ? 'error' : 'fail',
        message: isServerError ? 'Something went wrong' : message,
    };

    if (!isServerError && error.stack) {
        payload.stack = error.stack;
    }

    return res.status(statusCode).json(payload);
};