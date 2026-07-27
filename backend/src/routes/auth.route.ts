import { Router } from "express";

import { VerifyJWT } from "../middlewares/auth.middleware.js";
import {
  signout,
  signin,
  signup,
  check,
} from "../controllers/auth.controller.js";

const router = Router();

router.route("/signup").post(signup);

router.route("/signin").post(signin);

router.route("/signout").post(VerifyJWT, signout);

router.route("/check").get(VerifyJWT, check);

export default router;
