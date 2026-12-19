"use client";

import {
  Alert,
  Anchor,
  Button,
  Container,
  Group,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconAlertCircle, IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { useFormStore } from "@/components/use-form-store";
import { useMutation } from "@/hooks/use-mutation";
import { routes } from "@/routes/routes";

import { AuthLayout } from "../components/auth-layout";
import classes from "./login.module.css";
import { LoginFormValues, LoginValidationSchema } from "./validation";
import { login } from "@/services/organization/organization.service";

export const LoginPage = () => {
  const t = useTranslations();
  const router = useRouter();

  const form = useFormStore<LoginFormValues>({
    initialValues: {
      email: "",
      password: "",
    },
    schema: LoginValidationSchema,
  });

  const {
    trigger: save,
    isMutating: loading,
    error,
  } = useMutation({
    key: ["login-fetcher"],
    mutationFn: login,
  });

  const handleSubmit = async (values: LoginFormValues) => {
    await save({
      email: values.email,
      password: values.password,
    });

    router.push(routes.dashboard);
  };

  return (
    <AuthLayout>
      <Container size={420} w="100%">
        <Stack gap={32}>
          <Stack gap={8}>
            <Title order={2} fw={700} ta="center">
              {t("auth.welcome-back")}
            </Title>

            <Text c="dimmed" size="sm" ta="center">
              {t("auth.login-description")}
            </Text>
          </Stack>

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="lg">
              <TextInput
                label={t("auth.email")}
                placeholder={t("auth.email")}
                withAsterisk
                leftSection="@"
                classNames={{ label: classes.label }}
                {...form.getInputProps("email")}
              />

              <PasswordInput
                label={t("auth.password")}
                placeholder={t("auth.password")}
                leftSection={<IconLock size={20} />}
                withAsterisk
                classNames={{
                  label: classes.label,
                  visibilityToggle: classes.visibleToggle,
                }}
                {...form.getInputProps("password")}
              />
              {error && (
                <Alert color="red" title="Error" icon={<IconAlertCircle />}>
                  {error.message}
                </Alert>
              )}
              <Button type="submit" fullWidth mt="xs" loading={loading}>
                {t("auth.login")}
              </Button>
            </Stack>
          </form>

          <Group justify="center" gap={4}>
            <Text className={classes.loginText}>
              {t("auth.dont-have-an-account")}
            </Text>

            <Anchor href={routes.signup} className={classes.loginLink}>
              {t("auth.register")}
            </Anchor>
          </Group>
        </Stack>
      </Container>
    </AuthLayout>
  );
};
