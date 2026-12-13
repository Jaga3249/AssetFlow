import { Grid, Group, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { IconPackage } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import classes from "../auth-layout.module.css";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  const t = useTranslations();

  return (
    <Grid gap={0} className={classes.wrapper}>
      {/* Left Section */}
      <Grid.Col span="auto" className={classes.imageSection}>
        <div className={classes.imageOverlay}>
          <Group gap="xs">
            <ThemeIcon size={42} radius="md" variant="white" c="dark">
              <IconPackage size={26} />
            </ThemeIcon>

            <Title order={2} c="white">
              {t("asset-flow")}
            </Title>
          </Group>

          <Stack gap="xs" className={classes.imageContent}>
            <Title order={1} c="white" size="2.5rem">
              {t("auth.manage-assets")}
              <br />
              {t("auth.simplify-workflow")}
            </Title>

            <Text c="gray.2" size="md" maw={420}>
              {t("auth.description")}
            </Text>
          </Stack>

          <Text c="gray.4" size="xs">
            {t("auth.copyright", { year: 2026 })}
          </Text>
        </div>
      </Grid.Col>

      {/* Right Section - Dynamic Content */}
      <Grid.Col span={4} className={classes.formSection}>
        {children}
      </Grid.Col>
    </Grid>
  );
};
