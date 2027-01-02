"use client";

import { Badge } from "@mantine/core";
import { useDebouncedValue, useDisclosure } from "@mantine/hooks";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { DataTableColumn } from "@/components/data-table";
import { useFetch } from "@/hooks/use-fetch";
import { getEmployeeStats, searchEmployees } from "@/services/employees/employees.service";
import type { Employee, EmployeeStatus } from "@/services/employees/types";
import { getOrganizationId } from "@/services/organization/organization.service";
import { EmployeeRowActions } from "./employee-row-actions";

type EmployeeRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  status: string;
  statusKey: EmployeeStatus;
};

const statusColors: Record<EmployeeStatus, string> = {
  active: "green",
  inactive: "gray",
  terminated: "red",
};

export const useEmployeeList = () => {
  const t = useTranslations();
  const [opened, { open, close }] = useDisclosure(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);
  const [{ page, pageSize }, setPagination] = useState({ page: 1, pageSize: 10 });
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const { data: organization } = useFetch({
    key: ["organization"],
    fetchFn: getOrganizationId,
  });
  const orgId = organization?.organization_id;

  const { data: employees, isLoading, mutate } = useFetch({
    key: orgId ? ["employees", orgId, String(page), String(pageSize), debouncedSearch] : null,
    fetchFn: () =>
      searchEmployees({
        organizationId: orgId as string,
        currentPage: page,
        pageSize,
        search: debouncedSearch,
      }),
  });

  const { data: stats, isLoading: isStatsLoading, mutate: mutateStats } = useFetch({
    key: orgId ? ["employee-stats", orgId] : null,
    fetchFn: () => getEmployeeStats(orgId as string),
  });

  const getEmployee = (id: string) => employees?.items.find((item) => item.id === id) ?? null;

  const rows: EmployeeRow[] = (employees?.items ?? []).map((employee) => {
    const status = (employee.status ?? "inactive") as EmployeeStatus;
    return {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      phone: employee.phone_no ?? "-",
      department: employee.departments?.name ?? "-",
      role: employee.roles?.name ?? "-",
      status: t(`status-options.${status}`),
      statusKey: status,
    };
  });

  const columns: DataTableColumn<EmployeeRow>[] = [
    { accessor: "name", title: t("name"), sortable: true },
    { accessor: "email", title: t("email"), sortable: true },
    { accessor: "phone", title: t("phone"), sortable: true },
    { accessor: "department", title: t("department"), sortable: true },
    { accessor: "role", title: t("role"), sortable: true },
    {
      accessor: "status",
      title: t("status"),
      sortable: true,
      render: (row) => (
        <Badge variant="light" color={statusColors[row.statusKey] ?? "gray"}>
          {row.status}
        </Badge>
      ),
    },
    {
      accessor: "actions",
      title: t("common.actions"),
      width: 60,
      textAlign: "center",
      render: (row) => (
        <EmployeeRowActions
          onUpdate={() => setEditingEmployee(getEmployee(row.id))}
          onDelete={() => setDeletingEmployee(getEmployee(row.id))}
        />
      ),
    },
  ];

  const handleClose = () => {
    close();
    void mutate();
    void mutateStats();
  };

  const handleMutate = async () => {
    await mutate();
    await mutateStats();
  };

  return {
    opened,
    open,
    handleClose,
    editingEmployee,
    setEditingEmployee,
    deletingEmployee,
    setDeletingEmployee,
    page,
    search,
    setSearch,
    setPagination,
    employees,
    isLoading,
    mutate: handleMutate,
    stats,
    isStatsLoading,
    rows,
    columns,
  };
};
