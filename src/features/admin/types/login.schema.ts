import { MESSAGES } from "@/shared/constants/message.constant";
import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: MESSAGES.VALIDATION.REQUIRED("Email") })
    .email({ message: MESSAGES.VALIDATION.INVALID_EMAIL }),
  password: z
    .string()
    .min(1, { message: MESSAGES.VALIDATION.REQUIRED("Password") }),
});

export type LoginFormValues = z.infer<typeof LoginSchema>;
