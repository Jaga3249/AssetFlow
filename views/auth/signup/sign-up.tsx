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
import { IconLock, IconPackage } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import classes from "./sign-up.module.css";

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
    <Modal
      opened={opened}
      onClose={close}
      title={
        <Group gap="xs">
          <IconPackage size={22} color="var(--mantine-color-gray-5)" />
          <Text fw={600} size="md" c="var(--mantine-color-gray-5)">
            {t("asset-flow")}
          </Text>
        </Group>
      }
      centered
      classNames={{ overlay: classes.overlay }}
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Flex direction="column" gap="md">
          <Group grow>
            <TextInput
              label={t("auth.firstname")}
              withAsterisk
              placeholder={t("auth.your-firstname")}
              key={form.key("firstname")}
              {...form.getInputProps("firstname")}
              classNames={{ label: classes.label }}
            />

            <TextInput
              label={t("auth.lastname")}
              withAsterisk
              placeholder={t("auth.your-lastname")}
              key={form.key("lastname")}
              {...form.getInputProps("lastname")}
              classNames={{ label: classes.label }}
            />
          </Group>

          <TextInput
            label={t("auth.email")}
            withAsterisk
            placeholder={t("auth.your-email")}
            leftSection="@"
            key={form.key("email")}
            {...form.getInputProps("email")}
            classNames={{ label: classes.label }}
          />

          <PasswordInput
            leftSection={<IconLock size={20} />}
            label={t("auth.password")}
            withAsterisk
            placeholder={t("auth.your-password")}
            key={form.key("password")}
            {...form.getInputProps("password")}
            classNames={{
              label: classes.label,
              visibilityToggle: classes.visibleToggle,
            }}
          />

          <PasswordInput
            leftSection={<IconLock size={20} />}
            label={t("auth.confirm-password")}
            withAsterisk
            placeholder={t("auth.your-confirm-password")}
            key={form.key("confirmPassword")}
            {...form.getInputProps("confirmPassword")}
            classNames={{
              label: classes.label,
              visibilityToggle: classes.visibleToggle,
            }}
          />

          <Group justify="space-between" align="center" mt="sm">
            <Group gap={2} align="center">
              <Text className={classes.loginText}>
                {t("auth.have-an-account")}
              </Text>

              <Anchor underline="always" href="#" className={classes.loginLink}>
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
