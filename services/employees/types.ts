export interface EmployeePayload {
  employeeCode: string;
  fullName: string;
  email: string;
  phone?: string;
  department: string;
  designation: string;
  status: "Active" | "Inactive";
  joinedDate?: string;
}

export type EmployeeStatus = "active" | "inactive" | "terminated";

export type Employee = {
  id: string;
  name: string;
  email: string;
  phone_no: string | null;
  address: string | null;
  department_id: string | null;
  role_id: string | null;
  status: EmployeeStatus;
  organization_id: string;
  created_at: string;
  updated_at: string;
};

export type CreateEmployeeInput = {
  name: string;
  email: string;
  phone_no?: string | null;
  address?: string | null;
  department_id?: string | null;
  role_id?: string | null;
  status?: EmployeeStatus;
  organization_id: string;
};

export type UpdateEmployeeInput = Partial<
  Omit<CreateEmployeeInput, "organization_id">
>;

export type EmployeeWithRelations = Employee & {
  departments?: { name?: string | null } | null;
  roles?: { name?: string | null } | null;
};

export type SearchEmployeesParams = {
  organizationId: string;
  currentPage: number;
  pageSize: number;
  search?: string;
};

export type SearchEmployeesResponse = {
  items: EmployeeWithRelations[];
  currentPage: number;
  totalRecord: number;
};
