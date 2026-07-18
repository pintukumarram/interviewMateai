import { z } from "zod";

export const registerSchema = z
  .object({
    full_name: z
      .string()
      .min(3, "Full name must be at least 3 characters"),

    email: z
      .string()
      .email("Invalid email address"),

    password: z
      .string()
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z.string(),

    agree: z.boolean().refine((val) => val === true, {
      message: "You must accept Terms & Privacy Policy",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });