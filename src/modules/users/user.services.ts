import User, { IUser } from "./user.model";
import bcrypt from "bcrypt";
import { findUserByEmail, findUserForActivation, findUserForLogin, findUserForTokenRefresh, saveUser, updateRefreshToken } from "./user.repository";
import crypto from "crypto";
import { sendEmail } from "../../utils/email";
import { ServiceResponse } from "../../@types/api";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/token";
import { DEFAULT_TTL } from "../../config/cacheConfig";
import { setCache } from "../../utils/cache";

export const registerUser = async (userData: {
  name: string;
  email: string;
  password: string;
}) => {
  try {
    const { name, email, password } = userData;

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return {
        success: false,
        message: "User already exists",
        error: ["An account with this email address already exists."],
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    //assign admin role for the frist user
    const existingUserCount = await User.estimatedDocumentCount();
    const assignedRole: IUser["role"] =
      existingUserCount === 0 ? "admin" : "user";

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: assignedRole,
    });
    await newUser.save();

    // Generate otp
    const activationCode = crypto.randomBytes(3).toString("hex").toUpperCase();
    newUser.activationCode = activationCode;
    newUser.activationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await saveUser(newUser);

    // Send verification email
    await sendEmail(
      email,
      "Activate Your Account - CodeTutor LMS",
      "activation",
      {
        activationCode,
        name: name,
        email: email,
      }
    );

    return {
      success: true,
      message: "User registered successfully",
      data: {
        message: "Please verify your email to activate your account.",
      },
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Registration failed",
      error: error.message,
    };
  }
};

// Activate user account
export const activateUser = async (
  email: string,
  activationCode: string
): Promise<ServiceResponse<{ user: IUser; message: string }>> => {
  try {
    const user = await findUserForActivation(email);
    if (!user) {
      return {
        success: false,
        message: "User not found",
        errors: ["No user found with this email"],
      };
    }

    if (user.activationCode !== activationCode) {
      return {
        success: false,
        message: "Invalid activation code",
        errors: ["The activation code provided is incorrect"],
      };
    }

    if (user.activationCodeExpiry && user.activationCodeExpiry < new Date()) {
      return {
        success: false,
        message: "Activation code has expired",
        errors: ["The activation code has expired. Please request a new one"],
      };
    }

    user.isVerified = true;
    user.activationCode = undefined;
    user.activationCodeExpiry = undefined;
    await saveUser(user);

    return {
      success: true,
      data: { user, message: "Account activated successfully." },
      message: "Account activated successfully",
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Account activation failed",
      errors: [error.message],
    };
  }
};

// Resend activation code
export const resendActivationCode = async (email: string): Promise<ServiceResponse<{ message: string; retryAfter?: number }>> => {
  try {
    const user = await findUserByEmail(email);
    
    if (!user) {
      return {
        success: false,
        message: "User not found",
        errors: ["No user found with this email address"]
      };
    }

    if (user.isVerified) {
      return {
        success: false,
        message: "Account already verified",
        errors: ["This account is already activated. Please login"]
      };
    }

    const COOLDOWN_PERIOD = 60 * 1000;
    if (user.lastActivationCodeSentAt) {
      const timeSinceLastSent = Date.now() - user.lastActivationCodeSentAt.getTime();
      const remainingTime = COOLDOWN_PERIOD - timeSinceLastSent;
      
      if (timeSinceLastSent < COOLDOWN_PERIOD) {
        const secondsRemaining = Math.ceil(remainingTime / 1000);
        return {
          success: false,
          message: "Please wait before requesting a new code",
          errors: [`Please wait ${secondsRemaining} seconds before requesting another activation code`],
          data: { 
            message: `Please wait ${secondsRemaining} seconds`, 
            retryAfter: secondsRemaining 
          }
        };
      }
    }

    const activationCode = crypto.randomBytes(3).toString("hex").toUpperCase();
    user.activationCode = activationCode;
    user.activationCodeExpiry = new Date(Date.now() + 10 * 60 * 1000);
    user.lastActivationCodeSentAt = new Date();

    await saveUser(user);

    await sendEmail(email, "Activate Your Account - CodeTutor LMS", "activation", { 
      activationCode, 
      name: user.name,
      email: email 
    });

    return {
      success: true,
      data: { message: "A new activation code has been sent to your email." },
      message: "Activation code sent successfully"
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Failed to resend activation code",
      errors: [error.message]
    };
  }
};

// user login
export const loginUser = async (email: string, password: string): Promise<ServiceResponse<{ user: IUser; accessToken: string; refreshToken: string }>> => {
  try {
    const user = await findUserForLogin(email);

    if (!user || !(await bcrypt.compare(password, user.password as string))) {
      return {
        success: false,
        message: "Incorrect email or password",
        errors: ["Invalid credentials provided"]
      };
    }
    
    if (!user.isVerified) {
      return {
        success: false,
        message: "Email not verified",
        errors: ["Please verify your email before logging in"]
      };
    }

    const accessToken = generateAccessToken({ id: user._id!.toString(), role: user.role });
    const refreshToken = generateRefreshToken({ id: user._id!.toString(), role: user.role });

    const expiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await updateRefreshToken(user, refreshToken, expiry);

    const userWithoutPassword = user.toObject();
    userWithoutPassword.password = undefined;

    await setCache(`user:${user._id!.toString()}`, userWithoutPassword, DEFAULT_TTL);

    return {
      success: true,
      data: { user: userWithoutPassword, accessToken, refreshToken },
      message: "Login successful"
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Login failed",
      errors: [error.message]
    };
  }
};

// refresh token
export const refreshAccessToken = async (refreshToken: string): Promise<ServiceResponse<{ accessToken: string; refreshToken: string }>> => {
  try {
    const decoded = verifyRefreshToken(refreshToken);

    const user = await findUserForTokenRefresh(decoded.id);
    if (!user || user.refreshToken !== refreshToken) {
      return {
        success: false,
        message: "Invalid refresh token",
        errors: ["The refresh token is invalid or expired"]
      };
    }

    const accessToken = generateAccessToken({ id: user._id!.toString(), role: user.role });
    const newRefreshToken = generateRefreshToken({ id: user._id!.toString(), role: user.role });

    const expiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await updateRefreshToken(user, newRefreshToken, expiry);

    const userWithoutPassword = user.toObject();
    userWithoutPassword.password = undefined;
    await setCache(`user:${user._id!.toString()}`, userWithoutPassword, DEFAULT_TTL);

    return {
      success: true,
      data: { accessToken, refreshToken: newRefreshToken },
      message: "Token refreshed successfully"
    };
  } catch (error: any) {
    return {
      success: false,
      message: "Token refresh failed",
      errors: [error.message]
    };
  }
};
