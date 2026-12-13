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
import { useRouter } from "next/navigation";

import { useFormStore } from "@/components/use-form-store";
import { useMutation } from "@/hooks/use-mutation";
import { routes } from "@/routes/routes";

import { AuthLayout } from "../components/auth-layout";
import { SignUpFormValues, SignUpValidationSchema } from "./vaidation";
import classes from "./sign-up.module.css";
import { registerOrganization } from "@/services/organization/organization.service";

export const SignUp = () => {
  const router = useRouter();
  const t = useTranslations();

  const form = useFormStore<SignUpFormValues>({
    initialValues: {
      organizationName: "",
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    schema: SignUpValidationSchema,
  });

  const { trigger: save, isMutating: loading } = useMutation({
    key: ["signup-featcher"],
    mutationFn: registerOrganization,
  });

  const handleSubmit = async (values: SignUpFormValues) => {
    await save({
      organizationName: values.organizationName,
      firstName: values.firstname,
      lastName: values.lastname,
      email: values.email,
      password: values.password,
    });

    router.push(routes.login);
  };

  const textFields = [
    {
      name: "organizationName",
      label: "organization-name",
      placeholder: "organization-name",
    },
    { name: "firstname", label: "firstname", placeholder: "firstname" },
    { name: "lastname", label: "lastname", placeholder: "lastname" },
    { name: "email", label: "email", placeholder: "email" },
  ] as const;

  const passwordFields = [
    { name: "password", label: "password", placeholder: "password" },
    {
      name: "confirmPassword",
      label: "confirm-password",
      placeholder: "confirm-password",
    },
  ] as const;

  return (
    <AuthLayout>
      <Container size={460} w="100%">
        <Stack gap="xl">
          <Stack gap={4}>
            <Title order={2} fw={700} ta="center">
              {t("auth.create-account")}
            </Title>
            <Text
              c="dimmed"
              size="sm"
              ta="center"
              tt="uppercase"
              fw={500}
              style={{ letterSpacing: "1px" }}
            >
              {t("auth.create-account-description")}
            </Text>
          </Stack>

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="md">
              {textFields.map(({ name, label, placeholder }) => (
                <TextInput
                  key={form.key(name)}
                  label={t(`auth.${label}`)}
                  placeholder={t(`auth.${placeholder}`)}
                  withAsterisk
                  leftSection={name === "email" ? "@" : undefined}
                  classNames={{ label: classes.label }}
                  {...form.getInputProps(name)}
                />
              ))}

              {passwordFields.map(({ name, label, placeholder }) => (
                <PasswordInput
                  key={form.key(name)}
                  label={t(`auth.${label}`)}
                  placeholder={t(`auth.${placeholder}`)}
                  leftSection={<IconLock size={20} />}
                  withAsterisk
                  classNames={{
                    label: classes.label,
                    visibilityToggle: classes.visibleToggle,
                  }}
                  {...form.getInputProps(name)}
                />
              ))}

              <Button type="submit" fullWidth mt="sm" loading={loading}>
                {t("auth.register")}
              </Button>
            </Stack>
          </form>

          <Group justify="center" gap={4}>
            <Text className={classes.loginText}>
              {t("auth.have-an-account")}
            </Text>
            <Anchor href={routes.login} className={classes.loginLink}>
              {t("auth.login")}
            </Anchor>
          </Group>
        </Stack>
      </Container>
    </AuthLayout>
  );
};
