import { Router } from "express";
import { registerController, loginController } from "../../controllers/auth.controller";
import { validate } from "../../middleware/validate.middleware";
import { registerSchema } from "../../validations/auth.validation";

const router = Router();

router.post("/register", validate(registerSchema), registerController);
router.post("/login",  loginController);

export default router;