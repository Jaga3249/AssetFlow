"use client";

import { Avatar, Button, Card, Group, SimpleGrid, Skeleton, Stack, Text, TextInput, ThemeIcon } from "@mantine/core";
import { IconPlus, IconSearch, IconUserCheck, IconUserOff, IconUsers } from "@tabler/icons-react";
import { DataTable } from "@/components/data-table";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { PageLayout } from "@/components/page-layout/page-layout";
import { AddEmployee } from "./add-employee";
import { DeleteEmployeeModal } from "./delete-employee-modal";
import { EditEmployee } from "./edit-employee";
import { useEmployeeList } from "./use-employee-list";
import { useTranslations } from "next-intl";

export const EmployeeList = () => {
  const t = useTranslations();
  const vm = useEmployeeList();

  const statCards = [
    {
      label: t("total-employees"),
      value: vm.stats?.total ?? 0,
      icon: IconUsers,
      color: "blue",
    },
    {
      label: t("active-employees"),
      value: vm.stats?.active ?? 0,
      icon: IconUserCheck,
      color: "green",
    },
    {
      label: t("inactive-employees"),
      value: vm.stats?.inactive ?? 0,
      icon: IconUserOff,
      color: "gray",
    },
  ];

  return (
    <PageLayout
      title={
        <Group gap="sm">
          <Avatar radius="xs" color="blue" size="sm">
            <IconUsers size={16} />
          </Avatar>
          <Text fw={600} size="sm">
            {t("employees")}
          </Text>
        </Group>
      }
      withBackLink={false}
      rightSection={
        <Button
          variant="default"
          size="xs"
          bdrs="xs"
          leftSection={<IconPlus size={15} />}
          onClick={vm.open}
        >
          {t("add-employee")}
        </Button>
      }
    >
      <ErrorBoundary>
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
            {statCards.map((card) => (
              <Card key={card.label} withBorder radius="md" padding="md">
                <Group justify="space-between" align="flex-start" wrap="nowrap">
                  <Stack gap={4}>
                    <Text size="xs" c="dimmed" fw={500}>
                      {card.label}
                    </Text>
                    {vm.isStatsLoading ? (
                      <Skeleton height={28} width={48} />
                    ) : (
                      <Text fw={700} size="xl" lh={1.2}>
                        {card.value}
                      </Text>
                    )}
                  </Stack>
                  <ThemeIcon variant="light" color={card.color} size="lg" radius="md">
                    <card.icon size={18} />
                  </ThemeIcon>
                </Group>
              </Card>
            ))}
          </SimpleGrid>
        <DataTable
          columns={vm.columns}
          records={vm.rows}
          totalRecords={vm.employees?.totalRecord ?? 0}
          page={vm.page}
          loading={vm.isLoading}
          onPaginationChange={vm.setPagination}
          searchUI={
            <TextInput
              placeholder={t("search-employees")}
              leftSection={<IconSearch size={18} />}
              value={vm.search}
              onChange={(event) => {
                vm.setSearch(event.currentTarget.value);
                vm.setPagination((current) => ({ ...current, page: 1 }));
              }}
            />
          }
        />
        </Stack>
      </ErrorBoundary>
      <AddEmployee close={vm.handleClose} opened={vm.opened} />
      {vm.editingEmployee && (
        <EditEmployee
          key={vm.editingEmployee.id}
          employee={vm.editingEmployee}
          close={() => vm.setEditingEmployee(null)}
          onSuccess={() => void vm.mutate()}
        />
      )}
      {vm.deletingEmployee && (
        <DeleteEmployeeModal
          employee={vm.deletingEmployee}
          close={() => vm.setDeletingEmployee(null)}
          onSuccess={() => void vm.mutate()}
        />
      )}
    </PageLayout>
  );
};
