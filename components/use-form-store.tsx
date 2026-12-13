"use client";

import { useTranslations } from "next-intl";
import {
  useForm,
  type UseFormInput,
  type UseFormReturnType,
} from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import type { z } from "zod";

interface UseAppFormProps<T extends Record<string, unknown>> extends Omit<
  UseFormInput<T>,
  "validate"
> {
  schema: z.ZodType<T>;
}

export const useFormStore = <T extends Record<string, unknown>>({
  schema,
  ...options
}: UseAppFormProps<T>): UseFormReturnType<T> => {
  const t = useTranslations();

  return useForm<T>({
    ...options,
    validate: (values) =>
      Object.fromEntries(
        Object.entries(zod4Resolver(schema)(values)).map(([key, error]) => [
          key,
          typeof error === "string" ? t(error) : error,
        ]),
      ),
  });
};
