"use client";

import { TextInput } from "@mantine/core";
import { IconSearch, IconX } from "@tabler/icons-react";

export interface LeftSectionContentProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export const LeftSectionContent = ({
  value,
  onChange,
  placeholder = "Search...",
}: LeftSectionContentProps) => (
  <TextInput
    aria-label="Search"
    placeholder={placeholder}
    leftSection={<IconSearch size={16} />}
    value={value}
    onChange={(event) => onChange?.(event.currentTarget.value)}
    w={190}
    rightSection={value && <IconX size={20} />}
  />
);
