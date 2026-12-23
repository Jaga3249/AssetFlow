export enum AssetStatus {
  Available = "available",
  Assigned = "assigned",
  Maintenance = "maintenance",
  NotAssigned = "not assigned",
}

export const ASSET_STATUS_VALUES = [
  AssetStatus.Available,
  AssetStatus.Assigned,
  AssetStatus.Maintenance,
  AssetStatus.NotAssigned,
] as const;
