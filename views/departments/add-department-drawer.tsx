"use client";

import {
  ActionIcon,
  Alert,
  Button,
  Drawer,
  Group,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { useTranslations } from "next-intl";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";

import { useFormStore } from "@/components/use-form-store";
import { useMutation } from "@/hooks/use-mutation";
import { createDepartment } from "@/services/departments/department.service";
import { DepartmentRoleList } from "./components/department-role-list";
import classes from "./department.module.css";
import { DepartmentSchema, FormValues } from "./validation";

interface Props {
  opened: boolean;
  close: () => void;
}

const initialValues = { departmentName: "", roleName: "", roles: [] };
const field = { size: "sm" as const, classNames: { label: classes.label } };
const iconButtonProps = { variant: "default" as const, radius: "xs" as const };

export function AddDepartmentDrawer({ opened, close }: Props) {
  const t = useTranslations();
  const { trigger: save, isMutating, error, reset } = useMutation({
    key: ["create-department"],
    mutationFn: createDepartment,
  });
  const form = useFormStore({ initialValues, schema: DepartmentSchema });

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const hasRole = (role: string) =>
    form.values.roles.some((r) => r.toLowerCase() === role.toLowerCase());

  const handleAddRole = () => {
    const role = form.values.roleName.trim();
    if (!role) return;
    if (hasRole(role))
      return form.setFieldError("roleName", t("validation.duplicate-role"));
    form.setValues({ roles: [...form.values.roles, role], roleName: "" });
    form.clearFieldError("roleName");
  };

  const handleSubmit = async (values: FormValues) => {
    const pending = values.roleName.trim();
    const allRoles =
      pending && !hasRole(pending) ? [...values.roles, pending] : values.roles;
    try {
      await save({ name: values.departmentName, roles: allRoles });
      handleClose();
    } catch {
      // Mutation error is shown in the footer alert
    }
  };

  const onSubmit = form.onSubmit(handleSubmit);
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
        <Text size="md">{t("add-department")}</Text>
        <ActionIcon {...closeButtonProps}><IconX size={20} /></ActionIcon>
      </Group>

      <form onSubmit={onSubmit} noValidate className={classes.form}>
        <Stack className={classes.content}>
          <TextInput
            label={t("department-name")}
            placeholder={t("department-name-placeholder")}
            withAsterisk
            {...field}
            {...form.getInputProps("departmentName")}
          />
          <TextInput
            label={t("role-name")}
            placeholder={t("role-name-placeholder")}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleAddRole();
              }
            }}
            {...field}
            {...form.getInputProps("roleName")}
          />
          <DepartmentRoleList form={form} />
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
