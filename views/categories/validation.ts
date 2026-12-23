import { z } from "zod";

import { ASSET_STATUS_VALUES } from "@/services/assets/enums";

export const CategorySchema = z.object({
  categoryName: z.string().trim().min(1, "validation.category-name-required"),
  status: z.enum(ASSET_STATUS_VALUES),
});

export type CategoryFormValues = z.infer<typeof CategorySchema>;
