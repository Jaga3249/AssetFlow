"use client";

import { ActionIcon, Alert, Button, Group, Stack, Text } from "@mantine/core";
import { IconDeviceFloppy, IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import classes from "./asset.module.css";

const iconButtonProps = { variant: "default" as const, radius: "xs" as const };

interface HeaderProps {
  title: string;
  onClose: () => void;
}

export function AssetDrawerHeader({ title, onClose }: HeaderProps) {
  const t = useTranslations();

  return (
    <Group className={classes.header}>
      <Text size="md">{title}</Text>
      <ActionIcon {...iconButtonProps} onClick={onClose} aria-label={t("close")}>
        <IconX size={20} />
      </ActionIcon>
    </Group>
  );
}

interface FooterProps {
  error: Error | null;
  isMutating: boolean;
  onCancel: () => void;
}

export function AssetDrawerFooter({ error, isMutating, onCancel }: FooterProps) {
  const t = useTranslations();

  return (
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
          onClick={onCancel}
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
  );
}
