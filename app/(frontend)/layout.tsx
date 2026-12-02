import { RootLayout } from "@/components/root-layout/root-layout";

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootLayout>{children}</RootLayout>;
}
