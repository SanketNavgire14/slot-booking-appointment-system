import dotenv from 'dotenv';
dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

if (!process.env.DATABASE_URL) {
    throw new Error("Missing environment variable: DATABASE_URL")
}

if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be set and at least 32 characters long")
}

const env = {
    PORT: Number(process.env.PORT) || 8080,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: jwtSecret,
    EXPIRE_IN: process.env.EXPIRE_IN || "30m"
};

export default env