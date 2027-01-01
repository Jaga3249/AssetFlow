"use client";

import { Group, Select } from "@mantine/core";
import { useFullscreenElement } from "@mantine/hooks";
import {
  DataTable as MantineDataTable,
  type DataTablePaginationRenderContext,
  type DataTableProps as MantineDataTableProps,
} from "mantine-datatable";
import { useState, type ReactNode } from "react";

import classes from "./index.module.css";
import {
  createSkeletonRecords,
  SkeletonPagination,
  toSkeletonColumns,
} from "./table-skeleton";
import { colKey, TableToolbarActions } from "./table-toolbar-actions";

export type { DataTableColumn, DataTableSortStatus } from "mantine-datatable";

export type DataTablePagination = { page: number; pageSize: number };

type ManagedPaginationProps =
  | "page"
  | "onPageChange"
  | "recordsPerPage"
  | "onRecordsPerPageChange";

export type DataTableProps<T> = Omit<
  Partial<MantineDataTableProps<T>>,
  ManagedPaginationProps
> & {
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  loading?: boolean;
  page?: number;
  onPaginationChange?: (pagination: DataTablePagination) => void;
  searchUI?: ReactNode;
};

const PAGE_SIZES = [10, 20, 30, 40, 50];
const DEFAULT_PAGINATION: DataTablePagination = { page: 1, pageSize: 10 };

export function DataTable<T>({
  columns = [],
  records = [],
  recordsPerPageOptions = PAGE_SIZES,
  onPaginationChange,
  page: controlledPage,
  leftSection,
  rightSection,
  loading = false,
  searchUI,
  ...props
}: DataTableProps<T>) {
  const { ref, toggle, fullscreen } = useFullscreenElement();
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);

  const updatePagination = (next: DataTablePagination) => {
    setPagination(next);
    onPaginationChange?.(next);
  };

  const keyedColumns = columns.map((col, i) => ({ col, key: colKey(col, i) }));
  const visibleColumns = keyedColumns.filter(
    ({ key }) => !hiddenColumns.includes(key),
  );

  const toggleColumn = (key: string) =>
    setHiddenColumns((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key],
    );

  const handlePageSizeChange = (size: number) => {
    if (Number.isFinite(size) && size > 0 && size !== pagination.pageSize)
      updatePagination({ page: 1, pageSize: size });
  };

  const visibleColumnDefs = visibleColumns.map(({ col }) => col);
  const tableProps = {
    ...props,
    columns: loading ? toSkeletonColumns(visibleColumnDefs) : visibleColumnDefs,
    records: loading ? createSkeletonRecords(pagination.pageSize) : records,
    idAccessor: loading ? "id" : props.idAccessor,
    recordsPerPageOptions,
    page: controlledPage ?? pagination.page,
    onPageChange: (nextPage: number) =>
      updatePagination({ ...pagination, page: nextPage }),
    recordsPerPage: pagination.pageSize,
    onRecordsPerPageChange: handlePageSizeChange,
    renderPagination: loading
      ? SkeletonPagination
      : (props.renderPagination ??
        (({ Controls }: DataTablePaginationRenderContext) => (
          <>
            <Controls.Text />
            <Controls.Pagination />
          </>
        ))),
  } as MantineDataTableProps<T>;

  return (
    <div
      className={classes.root}
      data-fullscreen={fullscreen || undefined}
      ref={ref}
    >
      <Group justify="space-between" align="center" gap="sm" mb="sm">
        {leftSection ?? (
          <Group gap="sm">
            <Select
              aria-label="Rows per page"
              data={[
                ...new Set([...recordsPerPageOptions, pagination.pageSize]),
              ]
                .sort((a, b) => a - b)
                .map(String)}
              value={String(pagination.pageSize)}
              onChange={(value) => handlePageSizeChange(Number(value))}
              allowDeselect={false}
              w={80}
            />

            {searchUI}
          </Group>
        )}

        {rightSection ?? (
          <TableToolbarActions
            columns={columns}
            visibleColumns={visibleColumns.map(({ key }) => key)}
            onToggleColumn={toggleColumn}
            onResetColumns={() => setHiddenColumns([])}
            fullscreen={fullscreen}
            onToggleFullscreen={toggle}
          />
        )}
      </Group>

      <MantineDataTable<T>
        withTableBorder
        highlightOnHover
        noRecordsText="No Record To show"
        minHeight={!loading && records.length === 0 ? 200 : undefined}
        styles={{
          header: {
            backgroundColor: "var(--mantine-color-gray-0)",
          },
        }}
        {...tableProps}
      />
    </div>
  );
}
