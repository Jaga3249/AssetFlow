"use client";

import { useTranslations } from "next-intl";

type Props = {
  translationKey: string;
};

export function Translate({ translationKey }: Props) {
  const t = useTranslations();

  return <>{t(translationKey)}</>;
}
