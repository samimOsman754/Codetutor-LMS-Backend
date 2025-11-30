import { z } from "zod";

// Base Zod validator for MongoDB ObjectId (conceptual)
// const objectIdSchema = z.string().min(1, "ID is required.");

// 1. Register Schema
export const registerUserSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    role: z.enum(["user", "instructor", "admin"]).optional().default("user"),
  }),
});

// 2. Activate Schema
export const activateUserSchema = z.object({
  body: z.object({
    email: z.string().email("Email is required."),
    activationCode: z.string().min(1, "Activation code is required."),
  }),
});

// 2b. Resend Activation Code Schema
export const resendActivationSchema = z.object({
  body: z.object({
    email: z.string().email('Valid email is required.'),
  }),
});

// 3. Schema for the user login endpoint
export const loginUserSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required.'),
  }),
});

// 4. Schema for refreshing the access token
export const refreshTokenSchema = z.object({
  cookies: z.object({
    refreshToken: z.string().optional(), 
  }),
});