import * as userController from "../controller/user.Controller.js";
import restrict from "../middleware/rbac.middleware.js";
import {protect} from "../middleware/auth.middleware.js"; //done
import { updateProfileSchema, updateUserRoleSchema } from "../validator/user.validator.js";
import validator from "../middleware/validate.middleware.js"

import { Router } from "express";

const router = Router();
router.use(protect)

router.patch(
    "/update",
    validator(updateProfileSchema),
    userController.updateMyUser
)

router.get(
    "/",
    restrict("ADMIN"),
    userController.getAllUsers
)

router.get(
    "/:id",
    restrict("ADMIN"),
    userController.getUserById
)

router.patch(
    "/:id/role",
    restrict("ADMIN"),
    validator(updateUserRoleSchema),
    userController.updateUserRole
)

router.get(
    "/user/getme",
    userController.getAllSlotHistory
)

export default router