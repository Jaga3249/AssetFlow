"use client";

import { Alert, Button, Group, Modal, Stack, Text } from "@mantine/core";
import { useTranslations } from "next-intl";

import { useMutation } from "@/hooks/use-mutation";
import { deleteAsset } from "@/services/assets/asset.service";
import type { Asset } from "@/services/assets/types";

interface Props {
  asset: Asset;
  close: () => void;
  onSuccess: () => void;
}

export function DeleteAssetModal({ asset, close, onSuccess }: Props) {
  const t = useTranslations();
  const { trigger: remove, isMutating, error, reset } = useMutation({
    key: ["delete-asset", asset.id],
    mutationFn: deleteAsset,
  });

  const handleClose = () => {
    reset();
    close();
  };

  const handleDelete = async () => {
    try {
      await remove(asset.id);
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
      title={t("delete-asset")}
      size="sm"
      centered
    >
      <Stack gap="md">
        <Text size="sm">
          {t("delete-asset-confirmation", { name: asset.name })}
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
