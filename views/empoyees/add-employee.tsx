"use client";

import { Alert, Avatar, Divider, Drawer, Group, Text } from "@mantine/core";
import { IconUserPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { FormStore } from "@/components/form/form-store";
import { useFormStore } from "@/components/use-form-store";
import { useFetch } from "@/hooks/use-fetch";
import { useMutation } from "@/hooks/use-mutation";
import {
  getRolesByDepartment,
  searchDepartments,
} from "@/services/departments/department.service";
import { createEmployee } from "@/services/employees/employees.service";
import type { EmployeeStatus } from "@/services/employees/types";
import { getOrganizationId } from "@/services/organization/organization.service";
import { EmployeeFormFields } from "./components/employee-form-fields";
import { initialValues } from "./constant";
import classes from "./employee.module.css";
import { EmployeeFormValues, employeeSchema } from "./validation";

interface AddEmployeeProp {
  opened: boolean;
  close: () => void;
}

export const AddEmployee = ({ opened, close }: AddEmployeeProp) => {
  const t = useTranslations();
  const form = useFormStore<EmployeeFormValues>({
    initialValues,
    schema: employeeSchema,
  });
  const department = form.values.department;

  const { data: departmentList, isLoading: loadingDepartments } = useFetch({
    key: ["departments"],
    fetchFn: searchDepartments,
  });
  const { data: roles, isLoading: loadingRoles } = useFetch({
    key: department ? ["roles", department] : null,
    fetchFn: () => getRolesByDepartment(department),
  });
  const { data: org } = useFetch({
    key: ["organization"],
    fetchFn: getOrganizationId,
  });
  const {
    trigger: save,
    isMutating,
    error,
    reset,
  } = useMutation({
    key: ["create-employee"],
    mutationFn: createEmployee,
  });

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const handleSubmit = async (values: EmployeeFormValues) => {
    const organizationId = org?.organization_id;
    if (!organizationId) throw new Error(t("organization-not-found"));
    await save({
      name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
      email: values.email.trim(),
      phone_no: values.phone.trim(),
      address: values.address.trim(),
      department_id: values.department,
      role_id: values.designation,
      status: values.status.toLowerCase() as EmployeeStatus,
      organization_id: organizationId,
    });
    handleClose();
  };

  return (
    <Drawer
      opened={opened}
      onClose={handleClose}
      title={
        <Group gap="sm" align="center">
          <Avatar radius="xs" color="blue.0">
            <IconUserPlus size={20} />
          </Avatar>
          <Text fw={600}>{t("add-employee")}</Text>
        </Group>
      }
      position="right"
      size="md"
      bg="gray.2"
      classNames={{ content: classes.content, body: classes.body }}
    >
      <Divider />
      <FormStore
        onSubmit={form.onSubmit(handleSubmit)}
        onCancel={handleClose}
        submitLabel={t("add-employee")}
        cancelLabel={t("cancel")}
        loading={isMutating}
      >
        {error && (
          <Alert color="red">
            <Text size="xs">{error.message}</Text>
          </Alert>
        )}
        <EmployeeFormFields
          form={form}
          departments={departmentList}
          loadingDepartments={loadingDepartments}
          roles={roles}
          loadingRoles={loadingRoles}
        />
      </FormStore>
    </Drawer>
  );
};
