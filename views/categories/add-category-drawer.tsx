"use client";

import {
  ActionIcon,
  Alert,
  Drawer,
  Group,
  Select,
  Text,
  TextInput,
} from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { FormStore } from "@/components/form/form-store";
import { useFormStore } from "@/components/use-form-store";
import { useFetch } from "@/hooks/use-fetch";
import { useMutation } from "@/hooks/use-mutation";
import { createCategory } from "@/services/assets/category.service";
import { AssetStatus } from "@/services/assets/enums";
import { getOrganizationId } from "@/services/organization/organization.service";
import classes from "./category.module.css";
import { CategoryFormValues, CategorySchema } from "./validation";

interface Props {
  opened: boolean;
  close: () => void;
}

const initialValues = { categoryName: "", status: AssetStatus.Available };
const field = { size: "sm" as const, classNames: { label: classes.label } };
const iconButtonProps = { variant: "default" as const, radius: "xs" as const };

export function AddCategoryDrawer({ opened, close }: Props) {
  const t = useTranslations();
  const {
    trigger: save,
    isMutating,
    error,
    reset,
  } = useMutation({
    key: ["create-category"],
    mutationFn: createCategory,
  });
  const { data: organizaion } = useFetch({
    key: ["current-user"],
    fetchFn: getOrganizationId,
  });
  const form = useFormStore({ initialValues, schema: CategorySchema });

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const handleSubmit = async (values: CategoryFormValues) => {
    const organizationId = organizaion?.organization_id;
    await save({ name: values.categoryName, organizationId });
    handleClose();
  };

  const statusOptions = [
    { value: AssetStatus.Available, label: t("status-options.available") },
    { value: AssetStatus.Assigned, label: t("status-options.assigned") },
    { value: AssetStatus.Maintenance, label: t("status-options.maintenance") },
    { value: AssetStatus.NotAssigned, label: t("status-options.not-assigned") },
  ];
  const closeButtonProps = {
    ...iconButtonProps,
    onClick: handleClose,
    "aria-label": t("close"),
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
      <Group className={classes.header}>
        <Text size="md">{t("add-category")}</Text>
        <ActionIcon {...closeButtonProps}>
          <IconX size={20} />
        </ActionIcon>
      </Group>

      <FormStore
        onSubmit={form.onSubmit(handleSubmit)}
        onCancel={handleClose}
        loading={isMutating}
        disabled={isMutating}
      >
        {error && (
          <Alert color="red">
            <Text size="xs">{error.message}</Text>
          </Alert>
        )}
        <TextInput
          label={t("category-name")}
          placeholder={t("category-name-placeholder")}
          withAsterisk
          {...field}
          {...form.getInputProps("categoryName")}
        />
        <Select
          label={t("status")}
          placeholder={t("select-status")}
          withAsterisk
          data={statusOptions}
          {...field}
          {...form.getInputProps("status")}
        />
      </FormStore>
    </Drawer>
  );
}
