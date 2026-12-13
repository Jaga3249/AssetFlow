import { supabase } from "@/supabase/client";
import { LoginPayload, RegisterOrganizationPayload } from "./types";

export const registerOrganization = async (
  payload: RegisterOrganizationPayload,
) => {
  const { data } = await supabase.auth.signUp({
    email: payload.email,
    password: payload.password,
    options: {
      data: {
        organization_name: payload.organizationName,
        first_name: payload.firstName,
        last_name: payload.lastName,
      },
    },
  });

  return data;
};

export const login = async (payload: LoginPayload) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: payload.email,
    password: payload.password,
  });

  if (error) throw error;

  return data;
};

export const logout = async () => {
  return await supabase.auth.signOut();
};
export const getCurrentUser = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
};
