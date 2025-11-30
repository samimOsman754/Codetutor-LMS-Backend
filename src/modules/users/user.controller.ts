import { Request, Response } from "express";
import * as userServices from "./user.services";
import { catchAsync } from "../../middlewares/catchAsync";
import { sendCreated, sendError, sendSuccess } from "../../utils/response";
import { setAuthCookies } from "../../utils/cookie";
import { AppError } from "../../utils/errorHandler";

// user registration
export const register = catchAsync(async (req: Request, res: Response) => {
  const result = await userServices.registerUser(req.body);

  if (!result.success) {
    return sendError(
      res,
      result.message || "Registration failed",
      400,
      result.error
    );
  }

  return sendCreated(res, undefined, result.data?.message ?? result.message);
});

// activate user account
export const activate = catchAsync(async (req: Request, res: Response) => {
  const result = await userServices.activateUser(
    req.body.email,
    req.body.activationCode
  );

  if (!result.success) {
    return sendError(
      res,
      result.message || "Activation failed",
      400,
      result.errors
    );
  }

  return sendSuccess(res, result.data, result.message);
});

// resend activation code
export const resendActivation = catchAsync(async (req: Request, res: Response) => {
  const result = await userServices.resendActivationCode(req.body.email);
  
  if (!result.success) {
    return sendError(res, result.message || 'Failed to resend activation code', 400, result.errors);
  }
  
  return sendSuccess(res, result.data, result.message);
});

// user login
export const login = catchAsync(async (req: Request, res: Response) => {
  const result = await userServices.loginUser(req.body.email, req.body.password);
  
  if (!result.success) {
    return sendError(res, result.message || 'Login failed', 401, result.errors);
  }
  
  const { user, accessToken, refreshToken } = result.data!;
  setAuthCookies(res, accessToken, refreshToken);
  
  return sendSuccess(res, { user, accessToken }, 'Login successful');
});

// refresh token
export const refresh = catchAsync(async (req: Request, res: Response) => {
  const token = req.cookies?.refreshToken;
  
  if (!token) {
    throw new AppError('Refresh token is required. Please login again', 401);
  }

  const result = await userServices.refreshAccessToken(token);
  
  if (!result.success) {
    return sendError(res, result.message || 'Token refresh failed', 401, result.errors);
  }
  
  const { accessToken, refreshToken: newRefreshToken } = result.data!;
  setAuthCookies(res, accessToken, newRefreshToken);
  
  return sendSuccess(res, { accessToken, refreshToken: newRefreshToken }, 'Access token refreshed');
});
