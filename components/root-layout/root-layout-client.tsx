"use client";

import { AppShell } from "@mantine/core";
import { Header } from "../header";
import { Sidebar } from "../sidebar";
import { sidebarConfig } from "@/sidebar-config";

export function RootLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      header={{ height: 50 }}
      navbar={{ width: 240, breakpoint: "sm" }}
      padding="md"
    >
      <Header />
      <Sidebar sidebarConfig={sidebarConfig} />
      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
}
