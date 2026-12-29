import * as userService from '../service/user.service.js';

export const updateMyUser = async (req, res, next) => {
    try {

        const authResult = await userService.updateUser(
            req.user.id,
            req.validated
        );
        res.status(200).json({
            status: "success",
            message: "User update success",
            data: authResult
        })

    } catch (error) {
        next(error)
    }
}

export const getAllUsers = async (req, res, next) => {
    try {

        const authAdmin = await userService.getAllUser();
        res.status(200).json({
            status: "success",
            message: "All users fetched successfully",
            data: authAdmin
        })

    } catch (error) {
        next(error)
    }
}

export const getUserById = async (req, res, next) => {
    try {

        const adminAuth = await userService.getUserById(req.params.id);
        res.status(200).json({
            status: "success",
            message: "User fetched successfully",
            data: adminAuth
        })

    } catch (error) {
        next(error)
    }
}

export const updateUserRole = async (req, res, next) => {
    try {
        const user = await userService.updateUserRole(
            req.params.id,
            req.validated.role
        );
        res.status(200).json({
            status: "success",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const getMyUser = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.user.id)
        res.status(200).json({
            status: "success",
            message: "User profile fetched successfully",
            data: user
        })
    } catch (error) {
        next(error)
    }
}