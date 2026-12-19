"use client";

import { AppShell, Avatar, Button, Group, Menu } from "@mantine/core";
import { IconLogout, IconPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import { useMutation } from "@/hooks/use-mutation";
import { useFetch } from "@/hooks/use-fetch";
import {
  getCurrentUser,
  logout,
} from "@/services/organization/organization.service";
import { useDisclosure } from "@mantine/hooks";
import { AddDepartmentDrawer } from "../views/departments/add-department-drawer";

export const Header = () => {
  const router = useRouter();
  const t = useTranslations();
  const [opened, { open, close }] = useDisclosure(false);

  const { data } = useFetch({
    key: ["currentUser"],
    fetchFn: getCurrentUser,
  });

  const { trigger: signOut, isMutating: loading } = useMutation({
    key: ["logout"],
    mutationFn: logout,
  });

  const handleLogout = async () => {
    await signOut();

    router.replace("/login");
    router.refresh();
  };

  const organizationName = data?.user_metadata.organization_name;
  const organizationOwnerName =
    `${data?.user_metadata.first_name ?? ""} ${data?.user_metadata.last_name ?? ""}`.trim();

  return (
    <>
      <AppShell.Header px="md">
        <Group h="100%" justify="space-between">
          {/* Project Name */}
          <Group gap="sm">
            <Avatar radius="md" color="blue">
              AF
            </Avatar>
            AssetFlow
          </Group>

          {/* Profile Menu */}
          <Group align="center">
            <Button
              variant="default"
              size="xs"
              leftSection={<IconPlus size={15} />}
              bdrs="xs"
              onClick={open}
            >
              {t("add-department")}
            </Button>
            <Menu position="bottom-end" shadow="md" width={220}>
              <Menu.Target>
                <Avatar
                  name={organizationOwnerName}
                  color="initials"
                  size="md"
                  style={{ cursor: "pointer" }}
                />
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Label>
                  {organizationName || t("header.organization-owner")}
                </Menu.Label>

                <Menu.Divider />

                <Menu.Label>
                  {organizationOwnerName || t("header.organization-owner")}
                </Menu.Label>

                <Menu.Divider />

                <Menu.Item
                  color="red"
                  leftSection={<IconLogout size={16} />}
                  onClick={handleLogout}
                  disabled={loading}
                >
                  {t("common.logout")}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>
      <AddDepartmentDrawer opened={opened} close={close} />
    </>
  );
};
