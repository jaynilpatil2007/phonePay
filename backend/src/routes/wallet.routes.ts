import { Router } from "express";

import {
  balance,
  transfer,
  getTransaction,
} from "../controllers/wallet.controller.js";
import { VerifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/balance").get(VerifyJWT, balance);

router.route("/transfer").post(VerifyJWT, transfer);

router.route("/transaction").get(VerifyJWT, getTransaction);

export default router;
