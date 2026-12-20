import * as providerService from "../service/provider.service.js";

export const creatingSlot = async (req, res, next) => {
    try {

        const slot = await providerService.creatSlotes(
            req.user.id,
            req.validated
        );
        res.status(201).json({
            status: "success",
            message: "slot created successfully",
            data: slot
        })

    } catch (error) {
        next(error)
    }
}