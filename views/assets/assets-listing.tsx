"use client";

import { Badge, Button } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/data-table";
import { PageLayout } from "@/components/page-layout/page-layout";
import { useFetch } from "@/hooks/use-fetch";
import { searchAsset } from "@/services/assets/asset.service";
import { AssetStatus } from "@/services/assets/enums";
import { AddAssetDrawer } from "@/views/assets/add-asset-drawer";
import { AddCategoryDrawer } from "@/views/categories/add-category-drawer";
import { ErrorBoundary } from "@/components/errors/error-boundary";

type AssetRow = {
  id: string;
  name: string;
  category: string;
  organization: string;
  serialNumber: string;
  status: string;
  statusKey: string;
};

const statusColors: Record<string, string> = {
  [AssetStatus.Available]: "green",
  [AssetStatus.Assigned]: "blue",
  [AssetStatus.Maintenance]: "orange",
  [AssetStatus.NotAssigned]: "gray",
};

export const AssetsListing = () => {
  const t = useTranslations();
  const [categoryOpened, { open: openCategory, close: closeCategory }] =
    useDisclosure(false);
  const [assetOpened, { open: openAsset, close: closeAsset }] =
    useDisclosure(false);
  const [{ page, pageSize }, setPagination] = useState({
    page: 1,
    pageSize: 10,
  });

  const {
    data: assets,
    isLoading,
    isValidating,
  } = useFetch({
    key: ["assets", String(page), String(pageSize)],
    fetchFn: () => searchAsset({ currentPage: page, pageSize }),
  });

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
  ];

  return (
    <PageLayout
      title={t("assets")}
      backLink="#"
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
          fetching={isLoading || isValidating}
          totalRecords={assets?.totalRecord}
          onPaginationChange={setPagination}
        />
      </ErrorBoundary>
      <AddCategoryDrawer opened={categoryOpened} close={closeCategory} />
      <AddAssetDrawer opened={assetOpened} close={closeAsset} />
    </PageLayout>
  );
};
