"use client";

import { Button, Group, Stack } from "@mantine/core";
import type { ReactNode, SubmitEventHandler } from "react";
import classes from "./form-store.module.css";

interface FormStoreProps {
  children: ReactNode;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
  onCancel: () => void;
  submitLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  disabled?: boolean;
}

export const FormStore = (props: FormStoreProps) => {
  const {
    children,
    onSubmit,
    onCancel,
    submitLabel = "Save",
    cancelLabel = "Cancel",
    loading = false,
    disabled = false,
  } = props;

  return (
    <form onSubmit={onSubmit} noValidate className={classes.form}>
      <Stack gap="md" className={classes.content}>
        {children}
      </Stack>

      <Group
        justify="flex-end"
        px="md"
        py="sm"
        className={classes.footer}
        bg="gray.0"
      >
        <Button
          variant="default"
          onClick={onCancel}
          type="button"
          size="xs"
          radius="xs"
        >
          {cancelLabel}
        </Button>

        <Button
          type="submit"
          loading={loading}
          disabled={disabled}
          size="xs"
          radius="xs"
        >
          {submitLabel}
        </Button>
      </Group>
    </form>
  );
};
