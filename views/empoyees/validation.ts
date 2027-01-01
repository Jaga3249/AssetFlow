import { z } from "zod";

export const employeeSchema = z.object({
  firstName: z.string().min(2, "validation.firstname-required"),
  lastName: z.string().min(2, "validation.lastname-required"),
  email: z.string().email("validation.invalid-email"),
  phone: z.string().min(10, "validation.phone-required"),
  address: z.string().trim(),
  department: z.string().min(1, "validation.department-required"),
  designation: z.string().min(1, "validation.designation-required"),
  status: z.enum(["Active", "Inactive"], {
    error: "validation.status-required",
  }),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;
