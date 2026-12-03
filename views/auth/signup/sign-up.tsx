"use client";

import {
  ActionIcon,
  Anchor,
  Button,
  Flex,
  Group,
  Modal,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconEye, IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

export const SignUp = () => {
  const [opened, { open, close }] = useDisclosure(true);
  const t = useTranslations();
  return (
    <Modal opened={opened} onClose={close} title="Authentication" centered>
      <Flex direction="column" gap="md">
        <Group>
          <TextInput
            label={t("auth.firstname")}
            required
            placeholder={t("auth.your-firstname")}
          />
          <TextInput
            label={t("auth.lastname")}
            required
            placeholder={t("auth.your-lastname")}
          />
        </Group>
        <TextInput
          label={t("auth.email")}
          required
          placeholder={t("auth.your-email")}
          leftSection="@"
        />
        <TextInput
          leftSection={<IconLock stroke={2} size={20} />}
          rightSection={<IconEye stroke={2} size={20} />}
          label={t("auth.password")}
          required
          placeholder={t("auth.your-password")}
        />
        <TextInput
          leftSection={<IconLock stroke={2} size={20} />}
          rightSection={<IconEye stroke={2} size={20} />}
          label={t("auth.confirm-password")}
          required
          placeholder={t("auth.your-confirm-password")}
        />
        <Group justify="space-between" align="center">
          <Group gap="0">
            <Text c="gray.5" fw={500} size="sm">
              {t("auth.have-an-account")}
            </Text>
            <Anchor underline="always" href="#">
              {t("auth.login")}
            </Anchor>
          </Group>
          <Button>{t("register")}</Button>
        </Group>
      </Flex>
    </Modal>
  );
};
