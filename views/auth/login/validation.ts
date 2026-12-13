import { z } from "zod";

export const LoginValidationSchema = z.object({
  email: z.email("validation.invalid-email"),
  password: z.string().min(1, "validation.password-required"),
});

export type LoginFormValues = z.infer<typeof LoginValidationSchema>;
