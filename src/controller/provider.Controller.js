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

export const slotList = async (req, res, next) => {
    try {
        const list = await providerService.providerList(req.body)
        res.status(200).json({
            status: "success",
            message: "All slotes successfully fatched",
            data: list
        })
    } catch (error) {
        next(error)
    }
}