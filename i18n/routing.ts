export const routing = {
  locales: ["en", "hi", "ml"],
  defaultLocale: "en",
} as const;

export type Locale = (typeof routing.locales)[number];
