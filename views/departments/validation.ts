import { z } from "zod";

export const DepartmentSchema = z.object({
  departmentName: z.string().trim().min(1, "validation.department-name-required"),
  roleName: z.string().trim(),
  roles: z.array(z.string()).min(1, "validation.roles-required"),
});
export type FormValues = z.infer<typeof DepartmentSchema>;
