import type { IUser } from "./user.types";

declare module "express-serve-static-core" {
  interface Request {
    user?: IUser & { _id?: any } | null;
  }
}
