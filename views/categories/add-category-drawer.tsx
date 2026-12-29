"use client";

import {
  ActionIcon,
  Alert,
  Button,
  Drawer,
  Group,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useTranslations } from "next-intl";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";

import { useFormStore } from "@/components/use-form-store";
import { useMutation } from "@/hooks/use-mutation";
import { createCategory } from "@/services/assets/category.service";
import { AssetStatus } from "@/services/assets/enums";
import { getOrganizationId } from "@/services/organization/organization.service";
import classes from "./category.module.css";
import { CategoryFormValues, CategorySchema } from "./validation";
import { useFetch } from "@/hooks/use-fetch";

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

  const onSubmit = form.onSubmit(handleSubmit);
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

      <form onSubmit={onSubmit} noValidate className={classes.form}>
        <Stack className={classes.content}>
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
        </Stack>

        <Stack className={classes.footer}>
          {error && (
            <Alert color="red" className={classes.errorAlert}>
              <Text size="xs">{error.message}</Text>
            </Alert>
          )}
          <Group className={classes.footerActions}>
            <Button
              size="sm"
              variant="outline"
              radius="sm"
              leftSection={<IconX size={16} />}
              onClick={handleClose}
            >
              {t("cancel")}
            </Button>
            <Button
              size="sm"
              type="submit"
              radius="sm"
              leftSection={<IconDeviceFloppy size={16} />}
              loading={isMutating}
              disabled={isMutating}
            >
              {t("save")}
            </Button>
          </Group>
        </Stack>
      </form>
    </Drawer>
  );
}
