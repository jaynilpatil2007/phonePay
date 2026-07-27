import express, { urlencoded } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(express.json({ limit: "5mb" }));
app.use(urlencoded({ extended: true, limit: "15mb" }));
app.use(express.static("public"));
app.use(cookieParser());

import authRoute from "./routes/auth.route.js";
import walletRoute from "./routes/wallet.routes.js";

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/wallet", walletRoute);

export { app };
