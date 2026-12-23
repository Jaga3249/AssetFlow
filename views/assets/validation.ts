import { z } from "zod";

import { ASSET_STATUS_VALUES } from "@/services/assets/enums";

export const AssetSchema = z.object({
  name: z.string().trim().min(1, "validation.asset-name-required"),
  categoryId: z.string().trim().min(1, "validation.category-required"),
  status: z.enum(ASSET_STATUS_VALUES),
  serialNumber: z.string().trim().min(1, "validation.serial-number-required"),
});

export type AssetFormValues = z.infer<typeof AssetSchema>;
