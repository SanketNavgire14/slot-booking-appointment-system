import { Router } from "express";
import * as providerController from "../controller/provider.Controller.js";
import restrict from "../middleware/rbac.middleware.js";
import { createServiceSchema } from "../validator/provider.validator.js";
import validate from "../middleware/validate.middleware.js"
import { protect } from "../middleware/auth.middleware.js";

const router = Router();
router.use(protect);

router.post(
    "/provider",
    restrict("PROVIDER"),
    validate(createServiceSchema),
    providerController.creatingSlot
)

export default router