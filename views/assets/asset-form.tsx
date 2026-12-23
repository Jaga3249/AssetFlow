"use client";

import { ActionIcon, Group, Select, Stack, TextInput } from "@mantine/core";
import { IconRefresh } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import type { UseFormReturnType } from "@mantine/form";

import { AssetStatus } from "@/services/assets/enums";
import classes from "./asset.module.css";
import { AssetDrawerFooter } from "./drawer-parts";
import { AssetFormValues } from "./validation";

const field = { size: "sm" as const, classNames: { label: classes.label } };
const iconButtonProps = { variant: "default" as const, radius: "xs" as const };

const generateSerialNumber = () =>
  `AST-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

interface Props {
  form: UseFormReturnType<AssetFormValues>;
  categoryOptions: { value: string; label: string }[];
  onSubmit: (values: AssetFormValues) => void | Promise<void>;
  error: Error | null;
  isMutating: boolean;
  onCancel: () => void;
}

export function AssetForm({
  form,
  categoryOptions,
  onSubmit,
  error,
  isMutating,
  onCancel,
}: Props) {
  const t = useTranslations();
  const statusOptions = [
    { value: AssetStatus.Available, label: t("status-options.available") },
    { value: AssetStatus.Assigned, label: t("status-options.assigned") },
    { value: AssetStatus.Maintenance, label: t("status-options.maintenance") },
    { value: AssetStatus.NotAssigned, label: t("status-options.not-assigned") },
  ];

  return (
    <form
      onSubmit={form.onSubmit(onSubmit)}
      noValidate
      className={classes.form}
    >
      <Stack className={classes.content}>
        <TextInput
          label={t("asset-name")}
          placeholder={t("asset-name-placeholder")}
          withAsterisk
          {...field}
          {...form.getInputProps("name")}
        />
        <Select
          label={t("category")}
          placeholder={t("select-category")}
          withAsterisk
          data={categoryOptions}
          {...field}
          {...form.getInputProps("categoryId")}
        />
        <Select
          label={t("status")}
          placeholder={t("select-status")}
          withAsterisk
          data={statusOptions}
          {...field}
          {...form.getInputProps("status")}
        />
        <Group align="flex-end" gap="xs" wrap="nowrap">
          <TextInput
            label={t("serial-number")}
            placeholder={t("serial-number-placeholder")}
            withAsterisk
            style={{ flex: 1 }}
            {...field}
            {...form.getInputProps("serialNumber")}
          />
          <ActionIcon
            {...iconButtonProps}
            size={36}
            aria-label={t("generate-serial-number")}
            onClick={() =>
              form.setFieldValue("serialNumber", generateSerialNumber())
            }
          >
            <IconRefresh size={16} />
          </ActionIcon>
        </Group>
      </Stack>

      <AssetDrawerFooter
        error={error}
        isMutating={isMutating}
        onCancel={onCancel}
      />
    </form>
  );
}
