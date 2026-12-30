import { AssetStatus } from "@/services/assets/enums";

export type AssetRow = {
  id: string;
  name: string;
  category: string;
  organization: string;
  serialNumber: string;
  status: string;
  statusKey: string;
};

export const statusColors: Record<string, string> = {
  [AssetStatus.Available]: "green",
  [AssetStatus.Assigned]: "blue",
  [AssetStatus.Maintenance]: "orange",
  [AssetStatus.NotAssigned]: "gray",
};
