import { ActionIcon, Box, Button, Group, ScrollArea, Stack, Text } from "@mantine/core";
import { IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { UseFormReturnType } from "@mantine/form";
import classes from "../department.module.css";
import { FormValues } from "../validation";

export const DepartmentRoleList = ({
  form,
}: {
  form: UseFormReturnType<FormValues>;
}) => {
  const t = useTranslations();
  const roles = form.values.roles;

  const handleRemoveRole = (index: number) => {
    form.setFieldValue("roles", roles.filter((_, i) => i !== index));
  };

  const handleClearRoles = () => {
    form.setFieldValue("roles", []);
  };

  return (
    <Box className={classes.roleListBox}>
      <Group justify="space-between" align="center" px="sm" py="xs" style={{ borderBottom: "1px solid var(--mantine-color-gray-2)" }}>
        <Text size="sm" fw={500}>
          {t("roles")}
        </Text>
        <Button variant="subtle" color="red" size="compact-xs" onClick={handleClearRoles} disabled={roles.length === 0}>
          {t("clear")}
        </Button>
      </Group>

      <ScrollArea h={260} type="auto" offsetScrollbars scrollbarSize={0}>
        {roles.length > 0 ? (
          <Stack gap={0}>
            {roles.map((role, index) => (
              <Group
                key={`${role}-${index}`}
                justify="space-between"
                align="center"
                px="sm"
                py="xs"
                className={classes.roleRow}
                style={index < roles.length - 1 ? { borderBottom: "1px solid var(--mantine-color-gray-2)" } : undefined}
              >
                <Group gap="sm" wrap="nowrap">
                  <Text size="xs" c="dimmed" w={18}>
                    {index + 1}.
                  </Text>
                  <Text size="sm">{role}</Text>
                </Group>

                <ActionIcon
                  variant="subtle"
                  color="red"
                  size="sm"
                  onClick={() => handleRemoveRole(index)}
                  aria-label={t("remove-role", { role })}
                >
                  <IconX size={16} />
                </ActionIcon>
              </Group>
            ))}
          </Stack>
        ) : (
          <Group justify="center" align="center" h={260}>
            <Text size="sm" c="dimmed">
              {t("no-roles-added")}
            </Text>
          </Group>
        )}
      </ScrollArea>
      {form.errors.roles && <Text className={classes.roleError}>{form.errors.roles}</Text>}
    </Box>
  );
};
