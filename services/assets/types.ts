export interface Category {
  id: string;
  organization_id: string;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateCategoryParams {
  organizationId: string;
  name: string;
  isActive?: boolean;
}

export interface Asset {
  id: string;
  organization_id: string;
  name: string;
  category_id: string;
  status: string;
  serial_number: string | null;
  organizationName: string;
  categoryName: string;
  created_at: string;
  updated_at: string;
}
export type SearchAssetResponse = {
  items: Asset[];
  currentPage: number;
  totalRecord: number;
};
export interface SearchAssetParams {
  currentPage: number;
  pageSize: number;
  search?: string;
}

export interface CreateAssetParams {
  organizationId: string;
  name: string;
  categoryId: string;
  status: string;
  serialNumber: string;
}

export interface UpdateAssetParams {
  id: string;
  name?: string;
  categoryId?: string;
  status?: string;
  serialNumber?: string | null;
}
