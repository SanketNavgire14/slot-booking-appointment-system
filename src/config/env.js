import dotenv from 'dotenv';
dotenv.config();

const jwtSecret = process.env.JWT_SECURE_KYE;
const requiredEnv = ["DATABASE_URL"];

if (!process.env[requiredEnv]) {
    throw new Error(`Missing environment variable : ${requiredEnv}`)
}

if (!jwtSecret || jwtSecret.length < 32) {
    throw new Error("JWT_SECRET_KYE must be set and at least 32 characters long")
}

const env = {
    PORT: Number(process.env.PORT) || 8080,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.DATABASE_URL,
    JWT_SECRET: jwtSecret,
    EXPIRE_IN: process.env.EXPIRE_IN || "30m"
};

export default env