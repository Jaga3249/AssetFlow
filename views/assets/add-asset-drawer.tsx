"use client";

import { Drawer } from "@mantine/core";
import { useTranslations } from "next-intl";

import { useFormStore } from "@/components/use-form-store";
import { useFetch } from "@/hooks/use-fetch";
import { useMutation } from "@/hooks/use-mutation";
import { createAsset } from "@/services/assets/asset.service";
import { searchCategories } from "@/services/assets/category.service";
import { AssetStatus } from "@/services/assets/enums";
import { getOrganizationId } from "@/services/organization/organization.service";
import classes from "./asset.module.css";
import { AssetForm } from "./asset-form";
import { AssetDrawerHeader } from "./drawer-parts";
import { AssetFormValues, AssetSchema } from "./validation";

interface Props {
  opened: boolean;
  close: () => void;
}

const initialValues: AssetFormValues = {
  name: "",
  categoryId: "",
  status: AssetStatus.Available,
  serialNumber: "",
};

export function AddAssetDrawer({ opened, close }: Props) {
  const t = useTranslations();
  const form = useFormStore({ initialValues, schema: AssetSchema });
  const { data: categories } = useFetch({ key: ["categories"], fetchFn: searchCategories });
  const { data: organization } = useFetch({ key: ["current-user"], fetchFn: getOrganizationId });
  const { trigger: save, isMutating, error, reset } = useMutation({
    key: ["create-asset"],
    mutationFn: createAsset,
  });

  const categoryOptions = (categories ?? []).map((c) => ({ value: c.id, label: c.name }));

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const handleSubmit = async (values: AssetFormValues) => {
    const organizationId = organization?.organization_id;
    if (!organizationId) throw new Error("Organization not found");
    await save({ organizationId, ...values });
    handleClose();
  };

  return (
    <Drawer
      opened={opened}
      onClose={handleClose}
      position="right"
      size="md"
      withCloseButton={false}
      classNames={{ body: classes.body }}
    >
      <AssetDrawerHeader title={t("add-asset")} onClose={handleClose} />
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
