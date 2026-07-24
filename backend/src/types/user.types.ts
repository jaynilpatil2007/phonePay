import type { Model } from "mongoose";

export interface IUser {
  username: string;
  email: string;
  password: string;
  refreshToken: string;
}

export interface IUserMethods {
  isPasswordCorrect(password: string): Promise<boolean>;
  generateAccessToken(): string;
  generateRefreshToken(): string;
}

export type UserModel = Model<IUser, {}, IUserMethods>;
