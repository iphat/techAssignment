import {Router} from "express";
import {registerController, getMeController, loginController, logoutController} from "../controllers/auth.controller.js"

const router = Router();

router.post("/register", registerController )
router.get("/get-me", getMeController )
router.post("/login", loginController)
router.post("/logout", logoutController)


export default router