"use client";

import { ActionIcon, Group, Text } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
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
