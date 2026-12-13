"use client";

import {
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
import { IconLock } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { useForm } from "@/components/use-form";
import { useMutation } from "@/hooks/use-mutation";

import { AuthLayout } from "../components/auth-layout";
import classes from "./login.module.css";
import { LoginFormValues, LoginValidationSchema } from "./validation";
import { login } from "@/services/auth.service";
import { routes } from "@/routes/routes";
import { useRouter } from "next/navigation";

export const LoginPage = () => {
  const t = useTranslations();
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    initialValues: {
      email: "",
      password: "",
    },
    schema: LoginValidationSchema,
  });

  const { trigger: save, isMutating: loading } = useMutation({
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
      <Container size={460} w="100%">
        <Stack gap="xl">
          <Stack gap={4}>
            <Title order={2} fw={700} ta="center">
              {t("auth.login")}
            </Title>

            <Text
              c="dimmed"
              size="sm"
              ta="center"
              tt="uppercase"
              fw={500}
              style={{ letterSpacing: "1px" }}
            >
              {t("auth.login-description")}
            </Text>
          </Stack>

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="md">
              <TextInput
                label={t("auth.email")}
                placeholder={t("auth.your-email")}
                withAsterisk
                leftSection="@"
                classNames={{ label: classes.label }}
                {...form.getInputProps("email")}
              />

              <PasswordInput
                label={t("auth.password")}
                placeholder={t("auth.your-password")}
                leftSection={<IconLock size={20} />}
                withAsterisk
                classNames={{
                  label: classes.label,
                  visibilityToggle: classes.visibleToggle,
                }}
                {...form.getInputProps("password")}
              />

              <Button type="submit" fullWidth mt="sm" loading={loading}>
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
