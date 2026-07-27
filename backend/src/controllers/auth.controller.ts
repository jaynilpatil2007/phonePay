import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import { User } from "../models/user.model.js";
import { Wallet } from "../models/wallet.model.js";

export const getRefreshAccessToken = async (userId: string) => {
  try {
    const user = await User.findById(userId);
    if (!user) throw new ApiError(400, "User not found");

    const refreshToken = user.generateRefreshToken();
    const accessToken = user.generateAccessToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: true });

    return { accessToken, refreshToken };
  } catch (error) {
    console.log("Error: ", error);
    throw new ApiError(
      500,
      "Something went wrong while generating access and refresh tokens",
    );
  }
};

export const signup = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password)
    throw new ApiError(404, "Fill all required credentials");

  const checkUser = await User.findOne({ username });
  if (checkUser) throw new ApiError(400, "Username is already exists");

  const checkEmail = await User.findOne({ email });
  if (checkEmail) throw new ApiError(400, "User already exists");

  const user = await User.create({
    username,
    email,
    password,
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );
  if (!createdUser)
    throw new ApiError(500, "Something went wrong while registring user");

  await Wallet.create({
    userId: user._id,
    balance: 1 + Math.random() * 10000,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, "SignUp Successfully", createdUser));
});

export const signin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    throw new ApiError(400, "Fill all required credentials");

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(400, "User not found, please signup");

  const isValidPassword = await user.isPasswordCorrect(password);
  if (!isValidPassword) throw new ApiError(404, "Incorrect password");

  const { accessToken, refreshToken } = await getRefreshAccessToken(
    user._id.toString(),
  );

  const options = {
    httpOnly: true,
    secure: false,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(200, "SignIn Successfull", user));
});

export const signout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        refreshToken: undefined,
      },
    },
    {
      new: true,
    },
  );

  const options = {
    httpOnly: true,
    secure: false,
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, "Signout Successfully", {}));
});

export const check = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, "User Authenticated", req.user));
});
