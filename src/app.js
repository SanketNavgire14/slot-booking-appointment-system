import cors from "cors";
import helmet from "helmet";
import express from "express";
import morgan from "morgan";

import authRouter from "./router/auth.router.js";
import userRouter from "./router/user.router.js";
import providerRouter from "./router/provider.router.js";
import bookingRouter from "./router/booking.router.js";

import { appError } from "./utils/appError.js";
import { errorMiddleware } from "./middleware/error.middleware.js"

const app = express()

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

if (process.env.NODE_ENV !== "production") {
    app.use(morgan("dev"))
}

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API is running"
    })
})



app.use("/v1/user", userRouter)
app.use("/v1/auth", authRouter)
app.use("/v1/provider", providerRouter)
app.use("/v1/booking", bookingRouter)

app.use((req, res, next) => {
    next(new appError("Router not found", 404))
})

app.use(errorMiddleware)

export default app