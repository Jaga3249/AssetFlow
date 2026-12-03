"use client";

import { AppShell } from "@mantine/core";
import { sidebarConfig } from "@/sidebar-config";
import { Header } from "../header";
import { Sidebar } from "../sidebar";

interface RootLayoutProps {
  children: React.ReactNode;
}

export const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <AppShell
      header={{
        height: 50,
      }}
      navbar={{
        width: 240,
        breakpoint: "sm",
      }}
      padding="md"
    >
      <Header />

      <Sidebar sidebarConfig={sidebarConfig} />

      <AppShell.Main>{children}</AppShell.Main>
    </AppShell>
  );
};
