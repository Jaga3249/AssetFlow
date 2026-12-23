"use client";

import { Button, Center, Stack, Text } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import { ErrorBoundary as ReactErrorBoundary } from "react-error-boundary";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const ErrorFallback = ({
  resetErrorBoundary,
}: {
  resetErrorBoundary: () => void;
}) => (
  <Center mih={200}>
    <Stack align="center" gap="sm">
      <IconAlertCircle size={32} color="var(--mantine-color-red-6)" />

      <Text fw={600}>Something went wrong!</Text>

      <Text size="sm" c="dimmed">
        Unable to display this content.
      </Text>

      <Button size="xs" variant="light" onClick={resetErrorBoundary}>
        Try again
      </Button>
    </Stack>
  </Center>
);

export const ErrorBoundary = ({ children }: Props) => (
  <ReactErrorBoundary
    FallbackComponent={ErrorFallback}
    onError={(error: unknown, info: unknown) => {
      console.error("Error Boundary:", error, info);
    }}
  >
    {children}
  </ReactErrorBoundary>
);
