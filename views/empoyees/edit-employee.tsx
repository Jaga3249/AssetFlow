"use client";

import { Alert, Avatar, Divider, Drawer, Group, Text } from "@mantine/core";
import { IconUserEdit } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { FormStore } from "@/components/form/form-store";
import { useFormStore } from "@/components/use-form-store";
import { useFetch } from "@/hooks/use-fetch";
import { useMutation } from "@/hooks/use-mutation";
import {
  getRolesByDepartment,
  searchDepartments,
} from "@/services/departments/department.service";
import { updateEmployee } from "@/services/employees/employees.service";
import type { Employee, EmployeeStatus } from "@/services/employees/types";
import { EmployeeFormFields } from "./components/employee-form-fields";
import classes from "./employee.module.css";
import { EmployeeFormValues, employeeSchema } from "./validation";

interface EditEmployeeProps {
  employee: Employee;
  close: () => void;
  onSuccess: () => void;
}

export const EditEmployee = ({
  employee,
  close,
  onSuccess,
}: EditEmployeeProps) => {
  const t = useTranslations();
  const nameParts = employee.name.trim().split(/\s+/);
  const initialValues: EmployeeFormValues = {
    firstName: nameParts[0] ?? "",
    lastName: nameParts.slice(1).join(" "),
    email: employee.email,
    phone: employee.phone_no ?? "",
    address: employee.address ?? "",
    department: employee.department_id ?? "",
    designation: employee.role_id ?? "",
    status: employee.status === "active" ? "Active" : "Inactive",
  };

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
  const {
    trigger: save,
    isMutating,
    error,
    reset,
  } = useMutation({
    key: ["update-employee", employee.id],
    mutationFn: (payload: Parameters<typeof updateEmployee>[1]) =>
      updateEmployee(employee.id, payload),
  });

  const handleClose = () => {
    form.reset();
    reset();
    close();
  };

  const handleSubmit = async (values: EmployeeFormValues) => {
    try {
      await save({
        name: `${values.firstName.trim()} ${values.lastName.trim()}`.trim(),
        email: values.email.trim(),
        phone_no: values.phone.trim(),
        address: values.address.trim(),
        department_id: values.department,
        role_id: values.designation,
        status: values.status.toLowerCase() as EmployeeStatus,
      });
    } catch {
      return;
    }
    onSuccess();
    handleClose();
  };

  return (
    <Drawer
      opened
      onClose={handleClose}
      title={
        <Group gap="sm" align="center">
          <Avatar radius="xs" color="blue.0">
            <IconUserEdit size={20} />
          </Avatar>
          <Text fw={600}>{t("edit-employee")}</Text>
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
        submitLabel={t("save")}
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
