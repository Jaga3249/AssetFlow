import { supabase } from "@/supabase/client";
import {
  Asset,
  CreateAssetParams,
  SearchAssetParams,
  SearchAssetResponse,
  UpdateAssetParams,
} from "./types";

export const searchAsset = async (
  props: SearchAssetParams,
): Promise<SearchAssetResponse> => {
  const { currentPage, pageSize, search } = props;
  const from = (currentPage - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from("assets")
    .select(
      `
        *,
        categories (name),
        organizations (name)
      `,
      { count: "exact" },
    )
    .order("created_at", { ascending: false });

  const trimmedSearch = search?.trim();
  if (trimmedSearch) {
    query = query.ilike("name", `%${trimmedSearch}%`);
  }

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  const formattedData: Asset[] = data.map((asset) => ({
    ...asset,
    categoryName: asset.categories.name,
    organizationName: asset.organizations.name,
  }));
  return {
    items: formattedData,
    currentPage,
    totalRecord: count ?? 0,
  };
};

export const createAsset = async ({
  organizationId,
  name,
  categoryId,
  status,
  serialNumber,
}: CreateAssetParams) => {
  const { data, error } = await supabase
    .from("assets")
    .insert({
      organization_id: organizationId,
      name: name.trim(),
      category_id: categoryId,
      status,
      serial_number: serialNumber.trim() || null,
    })
    .select()
    .single();

  if (error) throw error;

  return data as Asset;
};

export const updateAsset = async ({
  id,
  name,
  categoryId,
  status,
  serialNumber,
}: UpdateAssetParams) => {
  const { data, error } = await supabase
    .from("assets")
    .update({
      ...(name !== undefined && { name: name.trim() }),
      ...(categoryId !== undefined && { category_id: categoryId }),
      ...(status !== undefined && { status }),
      ...(serialNumber !== undefined && {
        serial_number: serialNumber?.trim() || null,
      }),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data as Asset;
};

export const deleteAsset = async (id: string) => {
  const { error } = await supabase.from("assets").delete().eq("id", id);

  if (error) throw error;
};
