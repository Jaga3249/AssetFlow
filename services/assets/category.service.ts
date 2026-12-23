import { supabase } from "@/supabase/client";
import { Category, CreateCategoryParams } from "./types";

export const searchCategories = async () => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data as Category[];
};

export const createCategory = async ({
  organizationId,
  name,
}: CreateCategoryParams) => {
  const { data, error } = await supabase
    .from("categories")
    .insert({
      organization_id: organizationId,
      name: name.trim(),
    })
    .select()
    .single();

  if (error) throw error;

  return data as Category;
};
export const deleteCategory = async (id: string) => {
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) throw error;
};
