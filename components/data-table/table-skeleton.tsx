"use client";

import { Skeleton } from "@mantine/core";
import type { DataTableColumn } from "mantine-datatable";

export function createSkeletonRecords(pageSize: number) {
  return Array.from({ length: pageSize }, (_, index) => ({
    id: `__skeleton-${index}`,
  }));
}

export function toSkeletonColumns<T>(
  columns: DataTableColumn<T>[],
): DataTableColumn<T>[] {
  return columns.map((col) => {
    const centered = col.textAlign === "center";
    return {
      ...col,
      render: () => (
        <Skeleton
          height={16}
          width={centered ? 24 : "70%"}
          mx={centered ? "auto" : undefined}
        />
      ),
    };
  });
}

export function SkeletonPagination() {
  return (
    <>
      <Skeleton height={20} width={120} />
      <Skeleton height={28} width={180} />
    </>
  );
}
