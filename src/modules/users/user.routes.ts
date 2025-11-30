import express from "express";
import { activate, login, refresh, register, resendActivation } from "./user.controller";
import { activateUserSchema, loginUserSchema, refreshTokenSchema, registerUserSchema, resendActivationSchema } from "./user.validation";
import { validate } from "../../middlewares/validate.middleware";


const router = express.Router();

router.post("/register", validate(registerUserSchema) ,register );
router.post('/activate-user', validate(activateUserSchema), activate);
router.post('/resend-activation', validate(resendActivationSchema), resendActivation);
router.post('/login', validate(loginUserSchema), login);
router.post('/refresh-token', validate(refreshTokenSchema), refresh);

export default router;
