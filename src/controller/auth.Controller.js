import * as authService from '../service/auth.service.js';

export const registerAuthUser = async (req, res, next) => {
    try {

        const authResult = await authService.registerUser(req.validated);
        res.status(201).json({
            status: "success",
            message: "Successfully create account",
            data: authResult
        })

    }
    catch (error) {
        next(error)
    }
}

export const loginAuthUser = async (req, res, next) => {
    try {

        const authResult = await authService.loginUser(req.validated);
        res.status(200).json({
            status: "success",
            message: "User login successfully, Welcome user",
            data: authResult
        })

    } catch (error) {
        next(error)
    }
}