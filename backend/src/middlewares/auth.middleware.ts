import jwt, { type JwtPayload } from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";

interface DecodedToken extends JwtPayload {
  _id: string;
}

export const VerifyJWT = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!token) throw new ApiError(400, "Unauthorized User");

  const accessToken = process.env.ACCESS_TOKEN_SECRET;

  try {
    const decodedUser = jwt.verify(
      token,
      accessToken!,
    ) as unknown as DecodedToken;

    if (
      !decodedUser ||
      typeof decodedUser === "string" ||
      typeof decodedUser !== "object" ||
      !("_id" in decodedUser)
    )
      throw new ApiError(401, "Invalid Token");

    const { _id } = decodedUser as DecodedToken;
    const user = await User.findById(_id);
    if (!user) throw new ApiError(401, "Invalid access Token");

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(
      500,
      error instanceof Error ? error.message : "Invalid access Token",
    );
  }
});
