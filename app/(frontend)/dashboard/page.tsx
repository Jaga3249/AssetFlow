"use client";

import { Text } from "@mantine/core";
import { useTranslations } from "next-intl";
const Dashboard = () => {
  const t = useTranslations();
  return <Text>{t("dashboard")}</Text>;
};
export default Dashboard;
