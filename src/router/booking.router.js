import * as bookingController from "../controller/booking.controller.js";
import validator from "../middleware/validate.middleware.js";
import restrict from "../middleware/rbac.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import {
    bookAppointmentSchema,
    appointmentStatus,
    cancelAppointment
} from "../validator/booking.validator.js";

import Router from "express";

const router = Router();
router.use(protect);

router.post(
    "/book/:id",
    restrict("USER"),
    validator(bookAppointmentSchema),
    bookingController.bookingAppointment
)

router.patch(
    "/:id/status",
    restrict("PROVIDER"),
    validator(appointmentStatus),
    bookingController.appointmentStatus
)

router.patch(
    "/:id/cancel",
    restrict("USER"),
    validator(cancelAppointment),
    bookingController.cancelAppointment
)

router.get(
    "/:id/booking",
    restrict("USER"),
    bookingController.allUserBooking
)

router.get(
    "/provider/slot",
    restrict("PROVIDER"),
    bookingController.allBookSlot
)


export default router