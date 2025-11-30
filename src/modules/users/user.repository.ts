import { ClientSession } from "mongoose";
import User, { IUser } from "./user.model";

// Read operations
export const findUserByEmail = (email: string) => {
  return User.findOne({ email });
};

export const findUserForActivation = (email: string): Promise<IUser | null> => {
  return User.findOne({ email }).select(
    "+activationCode +activationCodeExpiry"
  );
};

export const findUserForLogin = (email: string): Promise<IUser | null> => {
  return User.findOne({ email }).select("+password");
};

// write operations

export const saveUser = (user: IUser, session?: ClientSession) => {
  return user.save({ session });
};

export const updateRefreshToken = (
  user: IUser,
  refreshToken: string,
  expiry: Date
): Promise<IUser> => {
  user.refreshToken = refreshToken;
  user.refreshTokenExpiry = expiry;
  return user.save();
};

export const findUserForTokenRefresh = (
  userId: string
): Promise<IUser | null> => {
  return User.findById(userId).select("+refreshToken");
};
