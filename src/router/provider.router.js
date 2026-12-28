import { Router } from "express";
import * as providerController from "../controller/provider.Controller.js";
import restrict from "../middleware/rbac.middleware.js";
import validate from "../middleware/validate.middleware.js"
import { protect } from "../middleware/auth.middleware.js";
import {
    createServiceSchema,
    updateServiceSchema
} from "../validator/provider.validator.js";

const router = Router();
router.use(protect);

router.post(
    "/slot/create",
    restrict("PROVIDER"),
    validate(createServiceSchema),
    providerController.creatingSlot
)
router.get(
    "/slot/list",
    providerController.providerList
)
router.patch(
    "/service/update",
    restrict("PROVIDER"),
    validate(updateServiceSchema),
    providerController.updateProviderService
)

export default router