import * as authController from "../controller/auth.Controller.js";
import validator from "../middleware/validate.middleware.js";
import {
    registerSchema,
    loginSchema
} from "../validator/auth.validator.js";

import {
    limitLoginAttempts,
    limitRegistrationAttempts
} from "../middleware/authRateLimit.middleware.js";

import { Router } from "express";

const router = Router()

router.post(
    "/register",
    limitRegistrationAttempts,
    validator(registerSchema),
    authController.registerAuthUser
)

router.post(
    "/login",
    limitLoginAttempts,
    validator(loginSchema),
    authController.loginAuthUser
)

export default router 