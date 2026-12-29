import app from "./app.js";
import env from "./config/env.js";
import prisma from "./config/database.js";

const PORT = env.PORT || 8080

const startServer = async () => {
    try {

        await prisma.$connect();

        console.log("Database connected successfully")

        const server = app.listen(PORT, () => {
            console.log(`API is now running on port : ${PORT}`)
        })

        const shutDown = async () => {
            server.close(async () => {
                await prisma.$disconnect();
                process.exit(0)
            })
        }

        process.on("SIGINT", shutDown);
        process.on("SIGTERM", shutDown);


    } catch (error) {
        console.error("Server startup failed:", error);
        await prisma.$disconnect();
        process.exit(1)
    }
}

startServer();