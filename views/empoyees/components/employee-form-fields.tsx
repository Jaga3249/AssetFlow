"use client";

import { Select, TextInput, Textarea } from "@mantine/core";
import type { UseFormReturnType } from "@mantine/form";
import { useTranslations } from "next-intl";
import type {
  Department,
  Role,
} from "@/services/departments/department.service";
import classes from "../employee.module.css";
import type { EmployeeFormValues } from "../validation";

const inputClassNames = { label: classes.label };
const toOptions = (items: { id: string; name: string }[] = []) =>
  items.map(({ id, name }) => ({ value: id, label: name }));
const textFields = [
  {
    name: "firstName",
    label: "first-name",
    placeholder: "first-name-placeholder",
  },
  {
    name: "lastName",
    label: "last-name",
    placeholder: "last-name-placeholder",
  },
  { name: "email", label: "email", placeholder: "email-placeholder" },
  { name: "phone", label: "phone", placeholder: "phone-placeholder" },
] as const;

interface EmployeeFormFieldsProps {
  form: UseFormReturnType<EmployeeFormValues>;
  departments?: Department[];
  loadingDepartments: boolean;
  roles?: Role[];
  loadingRoles: boolean;
}

export const EmployeeFormFields = ({
  form,
  departments,
  loadingDepartments,
  roles,
  loadingRoles,
}: EmployeeFormFieldsProps) => {
  const t = useTranslations();
  const department = form.values.department;
  const statusOptions = [
    { value: "Active", label: t("status-options.active") },
    { value: "Inactive", label: t("status-options.inactive") },
  ];

  return (
    <>
      {textFields.map(({ name, label, placeholder }) => (
        <TextInput
          key={form.key(name)}
          label={t(label)}
          placeholder={t(placeholder)}
          type={name === "email" ? "email" : undefined}
          withAsterisk
          classNames={inputClassNames}
          {...form.getInputProps(name)}
        />
      ))}
      <Textarea
        label={t("address")}
        placeholder={t("address-placeholder")}
        autosize
        minRows={2}
        maxRows={4}
        key={form.key("address")}
        classNames={inputClassNames}
        {...form.getInputProps("address")}
      />
      <Select
        label={t("department")}
        placeholder={t("select-department")}
        withAsterisk
        data={toOptions(departments)}
        loading={loadingDepartments}
        key={form.key("department")}
        classNames={inputClassNames}
        {...form.getInputProps("department")}
      />
      <Select
        label={t("designation")}
        withAsterisk
        placeholder={
          department ? t("select-designation") : t("select-department-first")
        }
        data={toOptions(roles)}
        loading={loadingRoles}
        disabled={!department}
        key={form.key("designation")}
        classNames={inputClassNames}
        {...form.getInputProps("designation")}
      />
      <Select
        label={t("status")}
        data={statusOptions}
        key={form.key("status")}
        classNames={inputClassNames}
        {...form.getInputProps("status")}
      />
    </>
  );
};
