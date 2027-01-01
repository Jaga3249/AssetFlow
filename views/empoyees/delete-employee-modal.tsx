"use client";

import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useTranslations } from "next-intl";

import { useMutation } from "@/hooks/use-mutation";
import { deleteEmployee } from "@/services/employees/employees.service";
import type { Employee } from "@/services/employees/types";

interface Props {
  employee: Employee;
  close: () => void;
  onSuccess: () => void;
}

export function DeleteEmployeeModal({ employee, close, onSuccess }: Props) {
  const t = useTranslations();
  const { trigger: remove, isMutating, error, reset } = useMutation({
    key: ["delete-employee", employee.id],
    mutationFn: deleteEmployee,
  });

  const handleClose = () => {
    reset();
    close();
  };

  const handleDelete = async () => {
    try {
      await remove(employee.id);
    } catch {
      return;
    }
    onSuccess();
    handleClose();
  };

  return (
    <Modal
      opened
      onClose={handleClose}
      title={t("delete-employee")}
      size="sm"
      centered
    >
      <Stack gap="md">
        <Text size="sm">
          {t("delete-employee-confirmation", { name: employee.name })}
        </Text>
        {error && (
          <Alert color="red">
            <Text size="xs">{error.message}</Text>
          </Alert>
        )}
        <Group justify="flex-end" gap="sm">
          <Button
            size="sm"
            variant="outline"
            radius="sm"
            onClick={handleClose}
            disabled={isMutating}
          >
            {t("cancel")}
          </Button>
          <Button
            size="sm"
            color="red"
            radius="sm"
            loading={isMutating}
            disabled={isMutating}
            onClick={handleDelete}
          >
            {t("common.delete")}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
