// import { RootLayout } from "@/components/root-layout/root-layout";

// export default function FrontendLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return <RootLayout>{children}</RootLayout>;
// }

import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import { mantineHtmlProps, MantineProvider } from "@mantine/core";

import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { theme } from "@/theme/theme";
import RootLayout from "@/components/root-layout/root-layout";

interface LocaleLayoutProps {
  children: React.ReactNode;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({ children }: LocaleLayoutProps) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html {...mantineHtmlProps} lang={locale}>
      <body>
        {" "}
        <MantineProvider theme={theme}>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <RootLayout>{children}</RootLayout>
          </NextIntlClientProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
