import { supabase } from "@/supabase/client";
import type {
  CreateEmployeeInput,
  SearchEmployeesParams,
  SearchEmployeesResponse,
  UpdateEmployeeInput,
} from "./types";

// Get employees with server-side pagination and search
export const searchEmployees = async ({
  organizationId,
  currentPage,
  pageSize,
  search,
}: SearchEmployeesParams): Promise<SearchEmployeesResponse> => {
  const from = (currentPage - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("employees")
    .select(
      `
        *,
        departments (name),
        roles (name)
      `,
      { count: "exact" },
    )
    .eq("organization_id", organizationId)
    .order("created_at", { ascending: false });

  const searchTerm = search?.trim().replace(/[,()]/g, "");
  if (searchTerm) {
    query = query.ilike("name", `%${searchTerm}%`);
  }

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  return {
    items: data,
    currentPage,
    totalRecord: count ?? 0,
  };
};

// Get employee by ID
export const getEmployeeById = async (id: string) => {
  const { data, error } = await supabase
    .from("employees")
    .select(
      `
        *,
        departments (name),
        roles (name)
      `,
    )
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
};

// Create employee
export const createEmployee = async (payload: CreateEmployeeInput) => {
  const { data, error } = await supabase
    .from("employees")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Update employee
export const updateEmployee = async (
  id: string,
  payload: UpdateEmployeeInput,
) => {
  const { data, error } = await supabase
    .from("employees")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Delete employee
export const deleteEmployee = async (id: string) => {
  const { error } = await supabase.from("employees").delete().eq("id", id);

  if (error) throw error;
};

export type EmployeeStats = {
  total: number;
  active: number;
  inactive: number;
};

// Get employee counts for summary cards
export const getEmployeeStats = async (
  organizationId: string,
): Promise<EmployeeStats> => {
  const [totalRes, activeRes, inactiveRes] = await Promise.all([
    supabase
      .from("employees")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", organizationId),
    supabase
      .from("employees")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", organizationId)
      .eq("status", "active"),
    supabase
      .from("employees")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", organizationId)
      .eq("status", "inactive"),
  ]);

  if (totalRes.error) throw totalRes.error;
  if (activeRes.error) throw activeRes.error;
  if (inactiveRes.error) throw inactiveRes.error;

  return {
    total: totalRes.count ?? 0,
    active: activeRes.count ?? 0,
    inactive: inactiveRes.count ?? 0,
  };
};
