"use client";

import {
  Anchor,
  Button,
  Flex,
  Group,
  Modal,
  PasswordInput,
  Text,
  TextInput,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { SignUpFormValues, SignUpValidationSchema } from "./vaidation";
import { useForm } from "@/components/use-form";

export const SignUp = () => {
  const [opened, { close }] = useDisclosure(true);
  const t = useTranslations();

  const form = useForm<SignUpFormValues>({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    schema: SignUpValidationSchema,
  });

  const handleSubmit = (values: SignUpFormValues) => {
    console.log(values);
  };

  return (
    <Modal opened={opened} onClose={close} title={t("asset-flow")} centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Flex direction="column" gap="md">
          <Group grow>
            <TextInput
              label={t("auth.firstname")}
              withAsterisk
              placeholder={t("auth.your-firstname")}
              key={form.key("firstname")}
              {...form.getInputProps("firstname")}
            />

            <TextInput
              label={t("auth.lastname")}
              withAsterisk
              placeholder={t("auth.your-lastname")}
              key={form.key("lastname")}
              {...form.getInputProps("lastname")}
            />
          </Group>

          <TextInput
            label={t("auth.email")}
            withAsterisk
            placeholder={t("auth.your-email")}
            leftSection="@"
            key={form.key("email")}
            {...form.getInputProps("email")}
          />

          <PasswordInput
            leftSection={<IconLock size={20} />}
            label={t("auth.password")}
            withAsterisk
            placeholder={t("auth.your-password")}
            key={form.key("password")}
            {...form.getInputProps("password")}
          />

          <PasswordInput
            leftSection={<IconLock size={20} />}
            label={t("auth.confirm-password")}
            withAsterisk
            placeholder={t("auth.your-confirm-password")}
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
          />

          <Group justify="space-between" align="center">
            <Group gap={0}>
              <Text c="gray.5" fw={500} size="sm">
                {t("auth.have-an-account")}
              </Text>

              <Anchor underline="always" href="#">
                {t("auth.login")}
              </Anchor>
            </Group>

            <Button type="submit">{t("auth.register")}</Button>
          </Group>
        </Flex>
      </form>
    </Modal>
  );
};
