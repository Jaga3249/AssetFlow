"use client";

import {
  Avatar,
  Badge,
  Button,
  Card,
  Group,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
} from "@mantine/core";
import { useDebouncedValue, useDisclosure } from "@mantine/hooks";
import {
  IconBox,
  IconCircleCheck,
  IconFileTextFilled,
  IconPlus,
  IconSearch,
  IconTool,
  IconUserCheck,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/data-table";
import { ErrorBoundary } from "@/components/errors/error-boundary";
import { PageLayout } from "@/components/page-layout/page-layout";
import { useFetch } from "@/hooks/use-fetch";
import { getAssetStats, searchAsset } from "@/services/assets/asset.service";
import type { Asset } from "@/services/assets/types";
import { getOrganizationId } from "@/services/organization/organization.service";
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

  const { data: org } = useFetch({
    key: ["current-user"],
    fetchFn: getOrganizationId,
  });
  const orgId = org?.organization_id;

  const {
    data: assets,
    isLoading,
    mutate: mutateAssets,
  } = useFetch({
    key: ["assets", String(page), String(pageSize), debouncedSearch],
    fetchFn: () =>
      searchAsset({ currentPage: page, pageSize, search: debouncedSearch }),
  });

  const {
    data: stats,
    isLoading: isStatsLoading,
    mutate: mutateStats,
  } = useFetch({
    key: orgId ? ["asset-stats", orgId] : null,
    fetchFn: () => getAssetStats(orgId as string),
  });

  const refresh = async () => {
    await mutateAssets();
    await mutateStats();
  };

  const handleAssetClose = () => {
    closeAsset();
    void refresh();
  };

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

  const statCards = [
    {
      label: t("total-assets"),
      value: stats?.total ?? 0,
      icon: IconBox,
      color: "blue",
    },
    {
      label: t("available-assets"),
      value: stats?.available ?? 0,
      icon: IconCircleCheck,
      color: "green",
    },
    {
      label: t("assigned-assets"),
      value: stats?.assigned ?? 0,
      icon: IconUserCheck,
      color: "indigo",
    },
    {
      label: t("maintenance-assets"),
      value: stats?.maintenance ?? 0,
      icon: IconTool,
      color: "orange",
    },
  ];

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
      title={
        <Group gap="sm">
          <Avatar radius="xs" color="blue" size="sm">
            {<IconFileTextFilled size={16} />}
          </Avatar>
          <Text fw={600} size="sm">
            {t("assets")}
          </Text>
        </Group>
      }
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
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="md">
            {statCards.map((card) => (
              <Card key={card.label} withBorder radius="md" padding="md">
                <Group justify="space-between" align="flex-start" wrap="nowrap">
                  <Stack gap={4}>
                    <Text size="xs" c="dimmed" fw={500}>
                      {card.label}
                    </Text>
                    {isStatsLoading ? (
                      <Skeleton height={28} width={48} />
                    ) : (
                      <Text fw={700} size="xl" lh={1.2}>
                        {card.value}
                      </Text>
                    )}
                  </Stack>
                  <ThemeIcon
                    variant="light"
                    color={card.color}
                    size="lg"
                    radius="md"
                  >
                    <card.icon size={18} />
                  </ThemeIcon>
                </Group>
              </Card>
            ))}
          </SimpleGrid>
          <DataTable
            columns={columns}
            records={rows}
            totalRecords={assets?.totalRecord}
            loading={isLoading}
            onPaginationChange={setPagination}
            searchUI={
              <TextInput
                placeholder="Search by asset name"
                leftSection={<IconSearch size={18} />}
                value={search}
                onChange={(event) => setSearch(event.currentTarget.value)}
              />
            }
          />
        </Stack>
      </ErrorBoundary>
      <AddCategoryDrawer opened={categoryOpened} close={closeCategory} />
      <AddAssetDrawer opened={assetOpened} close={handleAssetClose} />
      {editingAsset && (
        <EditAssetDrawer
          asset={editingAsset}
          close={() => setEditingAsset(null)}
          onSuccess={refresh}
        />
      )}
      {deletingAsset && (
        <DeleteAssetModal
          asset={deletingAsset}
          close={() => setDeletingAsset(null)}
          onSuccess={refresh}
        />
      )}
    </PageLayout>
  );
};
