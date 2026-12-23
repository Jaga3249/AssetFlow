"use client";

import { Box, Button, Divider, Group, Stack, Text } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import type { ReactNode } from "react";

interface PageLayoutProps {
  title: ReactNode;
  rightSection?: ReactNode;
  children?: ReactNode;
  withBackLink?: boolean;
  backLink?: string;
}

export const PageLayout = ({
  title,
  rightSection,
  children,
  withBackLink = true,
  backLink,
}: PageLayoutProps) => {
  const t = useTranslations();

  return (
    <Stack gap={0}>
      <Group justify="space-between" p="sm" wrap="nowrap">
        <Group gap="sm" wrap="nowrap">
          {withBackLink && backLink && (
            <Button
              component={Link}
              href={backLink}
              leftSection={<IconArrowLeft size={15} />}
              variant="default"
              size="xs"
            >
              {t("common.back")}
            </Button>
          )}
          {title}
        </Group>

        {rightSection ? <Group gap="sm">{rightSection}</Group> : null}
      </Group>
      <Divider />
      <Box p="md">{children}</Box>
    </Stack>
  );
};
