import { supabase } from "@/supabase/client";

interface CreateDepartmentParams {
  name: string;
  roles: string[];
}

export interface Department {
  id: string;
  name: string;
}

export interface Role {
  id: string;
  department_id: string;
  name: string;
}

export const searchDepartments = async (): Promise<Department[]> => {
  const { data, error } = await supabase
    .from("departments")
    .select("id, name")
    .order("name", { ascending: true });

  if (error) throw error;

  return data;
};

export const getRolesByDepartment = async (
  departmentId: string,
): Promise<Role[]> => {
  const { data, error } = await supabase
    .from("roles")
    .select("id, department_id, name")
    .eq("department_id", departmentId)
    .order("name", { ascending: true });

  if (error) throw error;

  return (data ?? []) as Role[];
};

export async function createDepartment({
  name,
  roles,
}: CreateDepartmentParams) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  console.log("Authenticated user ID:", user?.id);
  if (!user) throw new Error("Unauthorized");

  const { data: membership, error: membershipError } = await supabase
    .from("organization_members")
    .select("organization_id")
    .eq("user_id", user.id)
    .eq("role", "owner")
    .single();

  if (membershipError) throw membershipError;
  console.log("membership--->", membership);
  //   return;

  const { data: department, error: departmentError } = await supabase
    .from("departments")
    .insert({
      organization_id: membership.organization_id,
      name: name.trim(),
    })
    .select()
    .single();

  if (departmentError) throw departmentError;

  const { data: createdRoles, error: rolesError } = await supabase
    .from("roles")
    .insert(
      [...new Set(roles.map((role) => role.trim()).filter(Boolean))].map(
        (role) => ({
          department_id: department.id,
          name: role,
        }),
      ),
    )
    .select();

  if (rolesError) throw rolesError;

  return { ...department, roles: createdRoles };
}
