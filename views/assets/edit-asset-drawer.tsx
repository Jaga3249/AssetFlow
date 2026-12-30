"use client";

import { Drawer } from "@mantine/core";
import { useTranslations } from "next-intl";

import { useFormStore } from "@/components/use-form-store";
import { useFetch } from "@/hooks/use-fetch";
import { useMutation } from "@/hooks/use-mutation";
import { updateAsset } from "@/services/assets/asset.service";
import { searchCategories } from "@/services/assets/category.service";
import type { Asset } from "@/services/assets/types";
import classes from "./asset.module.css";
import { AssetForm } from "./asset-form";
import { AssetDrawerHeader } from "./drawer-parts";
import { AssetFormValues, AssetSchema } from "./validation";

interface Props {
  asset: Asset;
  close: () => void;
  onSuccess: () => void;
}

export function EditAssetDrawer({ asset, close, onSuccess }: Props) {
  const t = useTranslations();
  const initialValues: AssetFormValues = {
    name: asset.name,
    categoryId: asset.category_id,
    status: asset.status as AssetFormValues["status"],
    serialNumber: asset.serial_number ?? "",
  };
  const form = useFormStore({ initialValues, schema: AssetSchema });
  const { data: categories } = useFetch({
    key: ["categories"],
    fetchFn: searchCategories,
  });
  const { trigger: save, isMutating, error, reset } = useMutation({
    key: ["update-asset", asset.id],
    mutationFn: updateAsset,
  });

  const categoryOptions = (categories ?? []).map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const handleSubmit = async (values: AssetFormValues) => {
    try {
      await save({ id: asset.id, ...values });
    } catch {
      return;
    }
    onSuccess();
    handleClose();
  };

  return (
    <Drawer
      opened
      onClose={handleClose}
      position="right"
      size="md"
      withCloseButton={false}
      classNames={{ body: classes.body }}
    >
      <AssetDrawerHeader title={t("edit-asset")} onClose={handleClose} />
      <AssetForm
        form={form}
        categoryOptions={categoryOptions}
        onSubmit={handleSubmit}
        error={error ?? null}
        isMutating={isMutating}
        onCancel={handleClose}
      />
    </Drawer>
  );
}
