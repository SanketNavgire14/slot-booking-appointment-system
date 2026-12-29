import * as bookingService from '../service/booking.service.js';

export const bookingAppointment = async (req, res, next) => {
    try {

        const booking = await bookingService.bookAppointment(
            req.user.id,
            req.params.id,
            req.validated.startTime
        )
        res.status(201).json({
            status: "success",
            message: "Appointment successfully booked",
            data: booking
        })
    } catch (error) {
        next(error)
    }
}

export const appointmentStatus = async (req, res, next) => {
    try {

        const userStatus = await bookingService.appointmentStatus(
            req.user.id,
            req.params.id,
            req.validated.status
        )
        res.status(200).json({
            status: "success",
            message: "Successfully status updated",
            data: userStatus
        })

    } catch (error) {
        next(error)
    }
}

export const cancelAppointment = async (req, res, next) => {
    try {

        const data = await bookingService.cancelBooking(
            req.user.id,
            req.params.id
        )
        res.status(200).json({
            status: "success",
            message: "successfully appointment canceled",
            data: data
        })

    } catch (error) {
        next(error)
    }
}

export const allUserBooking = async (req, res, next) => {
    try {
        const myBooking = await bookingService.userAllBookingList(req.user.id)
        res.status(200).json({
            status: "success",
            message: "All bookings fetched",
            data: myBooking
        })
    } catch (error) {
        next(error)
    }
}

export const allBookSlot = async (req, res, next) => {
    try {
        const slot = await bookingService.getBookedSlots(req.user.id)
        res.status(200).json({
            status: "success",
            message: "Provider bookings fetched",
            data: slot
        })
    } catch (error) {
        next(error)
    }
}