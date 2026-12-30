"use client";

import { Badge, Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/data-table";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { PageLayout } from "@/components/page-layout/page-layout";
import { useFetch } from "@/hooks/use-fetch";
import { searchAsset } from "@/services/assets/asset.service";
import type { Asset } from "@/services/assets/types";
import { AddAssetDrawer } from "@/views/assets/add-asset-drawer";
import { AssetRowActions } from "@/views/assets/asset-row-actions";
import { statusColors, type AssetRow } from "@/views/assets/types";
import { DeleteAssetModal } from "@/views/assets/delete-asset-modal";
import { EditAssetDrawer } from "@/views/assets/edit-asset-drawer";
import { AddCategoryDrawer } from "@/views/categories/add-category-drawer";

export const AssetsListing = () => {
  const t = useTranslations();
  const [categoryOpened, { open: openCategory, close: closeCategory }] =
    useDisclosure(false);
  const [assetOpened, { open: openAsset, close: closeAsset }] =
    useDisclosure(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [deletingAsset, setDeletingAsset] = useState<Asset | null>(null);
  const [{ page, pageSize }, setPagination] = useState({
    page: 1,
    pageSize: 10,
  });

  const {
    data: assets,
    isLoading,
    isValidating,
    mutate: mutateAssets,
  } = useFetch({
    key: ["assets", String(page), String(pageSize)],
    fetchFn: () => searchAsset({ currentPage: page, pageSize }),
  });

  const assetsById = useMemo(
    () => new Map((assets?.items ?? []).map((asset) => [asset.id, asset])),
    [assets],
  );

  const rows = useMemo<AssetRow[]>(
    () =>
      (assets?.items ?? []).map((asset) => ({
        id: asset.id,
        name: asset.name,
        category: asset.categoryName ?? "-",
        organization: asset.organizationName ?? "-",
        serialNumber: asset.serial_number ?? "-",
        status: t(`status-options.${asset.status.replace(/\s+/g, "-")}`),
        statusKey: asset.status,
      })),
    [assets, t],
  );

  const handleSuccess = () => mutateAssets();

  const columns: DataTableColumn<AssetRow>[] = [
    { accessor: "name", title: t("asset-name"), sortable: true },
    { accessor: "category", title: t("category"), sortable: true },
    { accessor: "organization", title: t("organization"), sortable: true },
    { accessor: "serialNumber", title: t("serial-number"), sortable: true },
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
        <AssetRowActions
          onUpdate={() => setEditingAsset(assetsById.get(row.id) ?? null)}
          onDelete={() => setDeletingAsset(assetsById.get(row.id) ?? null)}
        />
      ),
    },
  ];

  return (
    <PageLayout
      title={t("assets")}
      withBackLink={false}
      rightSection={
        <>
          <Button
            variant="default"
            size="xs"
            leftSection={<IconPlus size={15} />}
            bdrs="xs"
            onClick={openCategory}
          >
            {t("add-category")}
          </Button>
          <Button
            variant="default"
            size="xs"
            leftSection={<IconPlus size={15} />}
            bdrs="xs"
            onClick={openAsset}
          >
            {t("add-asset")}
          </Button>
        </>
      }
    >
      <ErrorBoundary>
        <DataTable
          columns={columns}
          records={rows}
          totalRecords={assets?.totalRecord}
          loading={isLoading}
          fetching={isValidating && !isLoading}
          onPaginationChange={setPagination}
        />
      </ErrorBoundary>
      <AddCategoryDrawer opened={categoryOpened} close={closeCategory} />
      <AddAssetDrawer opened={assetOpened} close={closeAsset} />
      {editingAsset && (
        <EditAssetDrawer
          asset={editingAsset}
          close={() => setEditingAsset(null)}
          onSuccess={handleSuccess}
        />
      )}
      {deletingAsset && (
        <DeleteAssetModal
          asset={deletingAsset}
          close={() => setDeletingAsset(null)}
          onSuccess={handleSuccess}
        />
      )}
    </PageLayout>
  );
};
