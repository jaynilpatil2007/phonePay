import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";

import { Wallet } from "../models/wallet.model.js";
import { Transaction } from "../models/transaction.model.js";
import { User } from "../models/user.model.js";

export const balance = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  if (!userId) throw new ApiError(401, "Unauthenticate user");

  const wallet = await Wallet.findOne({ userId }).select("balance");
  if (!wallet) throw new ApiError(404, "Wallet not found");

  return res.status(200).json(
    new ApiResponse(200, "Balance fetch successfully", {
      balance: wallet?.balance,
    }),
  );
});

export const transfer = asyncHandler(async (req, res) => {
  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    const { amount, username } = req.body;

    if (!amount || amount < 0) throw new ApiError(400, "amount can't be negetive");

    const wallet = await Wallet.findOne({ userId: req.user?._id }).session(session);
    if (!wallet) {
      await session.abortTransaction();
      throw new ApiError(404, "Wallet not found");
    }

    if (wallet.balance < amount) {
      await session.abortTransaction();
      throw new ApiError(400, "Insufficient Balance");
    }

    const receiver = await User.findOne({ username });
    if (!receiver) {
      await session.abortTransaction();
      throw new ApiError(400, "Invalid Account");
    }

    const recieverWallet = await Wallet.findOne({ userId: receiver._id }).session(session);
    if (!recieverWallet) {
      await session.abortTransaction();
      throw new ApiError(400, "Invalid Account");
    }

    await Wallet.updateOne({ userId: req.user?._id }, { $inc: { balance: -amount } }).session(session);
    await Wallet.updateOne({ userId: receiver._id }, { $inc: { balance: amount } }).session(session);

    await Transaction.create([
      {
        senderId: req.user?._id,
        username,
        amount,
      },
    ], { session });

    await session.commitTransaction();
    return res.status(200).json(new ApiResponse(200, "Money has sended successfully", {}));
  } finally {
    session.endSession();
  }
});

export const getTransaction = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ senderId: req.user._id });

  return res
    .status(200)
    .json(
      new ApiResponse(200, "Transactions fetched successfully", transactions),
    );
});
