import { supabase } from "@/supabase/client";
import {
  Asset,
  CreateAssetParams,
  SearchAssetParams,
  SearchAssetResponse,
} from "./types";

export const searchAsset = async (
  props: SearchAssetParams,
): Promise<SearchAssetResponse> => {
  const { currentPage, pageSize } = props;
  const from = (currentPage - 1) * pageSize;
  const to = from + pageSize - 1;
  const { data, error, count } = await supabase
    .from("assets")
    .select(
      `
        *,
        categories (name),
        organizations (name)
      `,
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(from, to);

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
