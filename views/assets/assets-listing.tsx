"use client";

import { Badge, Button, TextInput } from "@mantine/core";
import { useDebouncedValue, useDisclosure } from "@mantine/hooks";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/data-table";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { PageLayout } from "@/components/page-layout/page-layout";
import { useFetch } from "@/hooks/use-fetch";
import { searchAsset } from "@/services/assets/asset.service";
import type { Asset } from "@/services/assets/types";
import { AddAssetDrawer } from "@/views/assets/add-asset-drawer";
import { AssetRowActions } from "@/views/assets/asset-row-actions";
import { DeleteAssetModal } from "@/views/assets/delete-asset-modal";
import { EditAssetDrawer } from "@/views/assets/edit-asset-drawer";
import { statusColors, type AssetRow } from "@/views/assets/types";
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
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebouncedValue(search, 400);

  const {
    data: assets,
    isLoading,
    mutate: mutateAssets,
  } = useFetch({
    key: ["assets", String(page), String(pageSize), debouncedSearch],
    fetchFn: () =>
      searchAsset({ currentPage: page, pageSize, search: debouncedSearch }),
  });

  const getAsset = (id: string) =>
    assets?.items?.find((item) => item.id === id) ?? null;
  const rows = assets?.items?.map((asset) => ({
    id: asset.id,
    name: asset.name,
    category: asset.categoryName ?? "-",
    organization: asset.organizationName ?? "-",
    serialNumber: asset.serial_number ?? "-",
    status: t(`status-options.${asset.status.replace(/\s+/g, "-")}`),
    statusKey: asset.status,
  }));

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
          onUpdate={() => setEditingAsset(getAsset(row.id))}
          onDelete={() => setDeletingAsset(getAsset(row.id))}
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
          {[
            { label: t("add-category"), onClick: openCategory },
            { label: t("add-asset"), onClick: openAsset },
          ].map(({ label, onClick }) => (
            <Button
              key={label}
              variant="default"
              size="xs"
              bdrs="xs"
              leftSection={<IconPlus size={15} />}
              onClick={onClick}
            >
              {label}
            </Button>
          ))}
        </>
      }
    >
      <ErrorBoundary>
        <DataTable
          columns={columns}
          records={rows}
          totalRecords={assets?.totalRecord}
          loading={isLoading}
          onPaginationChange={setPagination}
          leftSection={
            <TextInput
              placeholder="Search by asset name"
              leftSection={<IconSearch size={18} />}
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
            />
          }
        />
      </ErrorBoundary>
      <AddCategoryDrawer opened={categoryOpened} close={closeCategory} />
      <AddAssetDrawer opened={assetOpened} close={closeAsset} />
      {editingAsset && (
        <EditAssetDrawer
          asset={editingAsset}
          close={() => setEditingAsset(null)}
          onSuccess={mutateAssets}
        />
      )}
      {deletingAsset && (
        <DeleteAssetModal
          asset={deletingAsset}
          close={() => setDeletingAsset(null)}
          onSuccess={mutateAssets}
        />
      )}
    </PageLayout>
  );
};
