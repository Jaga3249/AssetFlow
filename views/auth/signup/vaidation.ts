import { z } from "zod";

export const SignUpValidationSchema = z
  .object({
    organizationName: z
      .string()
      .trim()
      .min(2, "validation.organization-name-required"),

    firstname: z.string().trim().min(2, "validation.firstname-required"),

    lastname: z.string().trim().min(2, "validation.lastname-required"),

    email: z.email("validation.invalid-email"),

    password: z.string().min(6, "validation.password-min-length"),

    confirmPassword: z.string().min(1, "validation.confirm-password-required"),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "validation.passwords-do-not-match",
    path: ["confirmPassword"],
  });

export type SignUpFormValues = z.infer<typeof SignUpValidationSchema>;
