"use client";

import {
  ActionIcon,
  Checkbox,
  Divider,
  Group,
  Menu,
  Text,
  Tooltip,
} from "@mantine/core";
import {
  IconMaximize,
  IconMinimize,
  IconRotate,
  IconSettings,
} from "@tabler/icons-react";
import type { DataTableColumn } from "mantine-datatable";
import { useTranslations } from "next-intl";

export function colKey<T>(c: DataTableColumn<T>, i: number) {
  return typeof c.accessor === "string" ? c.accessor : "col-" + i;
}

export function colLabel<T>(c: DataTableColumn<T>, i: number, fallback?: string) {
  if (typeof c.title === "string") return c.title;
  return typeof c.accessor === "string"
    ? c.accessor
    : (fallback ?? "Column " + (i + 1));
}

type Props<T> = {
  columns: DataTableColumn<T>[];
  visibleColumns: string[];
  onToggleColumn: (key: string) => void;
  onResetColumns: () => void;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
};

export function TableToolbarActions<T>({
  columns,
  visibleColumns,
  onToggleColumn,
  onResetColumns,
  fullscreen,
  onToggleFullscreen,
}: Props<T>) {
  const t = useTranslations();

  return (
    <Group>
      <Menu
        width={150}
        position="bottom-end"
        withArrow
        shadow="md"
        closeOnItemClick={false}
      >
        <Menu.Target>
          <Tooltip label={t("common.settings")} withArrow>
            <ActionIcon
              variant="default"
              size="lg"
              aria-label={t("common.settings")}
            >
              <IconSettings size={18} />
            </ActionIcon>
          </Tooltip>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Label>{t("common.columns")}</Menu.Label>
          <Divider mb="sm" />

          {columns.map((col, i) => {
            const key = colKey(col, i);

            return (
              <Menu.Item
                key={key}
                closeMenuOnClick={false}
                mb="xs"
                bdrs="xs"
                py="xs"
                onClick={() => onToggleColumn(key)}
              >
                <Checkbox
                  size="xs"
                  label={colLabel(col, i, t("common.column", { number: i + 1 }))}
                  checked={visibleColumns.includes(key)}
                  onChange={() => onToggleColumn(key)}
                  onClick={(event) => event.stopPropagation()}
                  radius="xs"
                  styles={{
                    body: { pointerEvents: "none" },
                  }}
                />
              </Menu.Item>
            );
          })}

          <Menu.Divider />

          <Menu.Item onClick={onResetColumns}>
            <Group gap="sm" align="center">
              <IconRotate size={16} />
              <Text size="xs">{t("common.reset-columns")}</Text>
            </Group>
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>

      <Tooltip
        label={fullscreen ? t("common.exit-fullscreen") : t("common.fullscreen")}
        withArrow
      >
        <ActionIcon
          variant="default"
          size="lg"
          aria-label={
            fullscreen ? t("common.exit-fullscreen") : t("common.enter-fullscreen")
          }
          onClick={onToggleFullscreen}
        >
          {fullscreen ? <IconMinimize size={18} /> : <IconMaximize size={18} />}
        </ActionIcon>
      </Tooltip>
    </Group>
  );
}
