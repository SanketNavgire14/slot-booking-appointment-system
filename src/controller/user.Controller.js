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
            message: "All user fatched successfully",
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
            message: "User fatched successfullly by id",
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

export const getAllSlotHistory = async (req, res, next) => {
    try {
        const service = userService.getUserAllSlot(req.params)
        res.status(200).json({
            status: "success",
            message: "User Slot history successfully fatched",
            data: service
        })
    } catch (error) {
        next(error)
    }
}