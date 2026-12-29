import * as providerService from "../service/provider.service.js";

export const creatingSlot = async (req, res, next) => {
    try {

        const slot = await providerService.createService(
            req.user.id,
            req.validated
        );
        res.status(201).json({
            status: "success",
            message: "Slot created successfully",
            data: slot
        })

    } catch (error) {
        next(error)
    }
}

export const updateProviderService = async (req, res, next) => {
    try {
        const update = await providerService.updateService(
            req.user.id,
            req.validated
        )
        res.status(200).json({
            status: "success",
            message: "Service successfully update",
            data: update
        })
    } catch (error) {
        next(error)
    }
}

export const providerList = async (req, res, next) => {
    try {
        const list = await providerService.listProviders();
        res.status(200).json({
            status: "success",
            message: "Providers fetched successfully",
            data: list
        })
    } catch (error) {
        next(error)
    }
}