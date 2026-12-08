import { useForm as useMantineForm, UseFormInput } from "@mantine/form";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { z } from "zod";

interface UseFormProps<T extends Record<string, unknown>> extends Omit<
  UseFormInput<T>,
  "initialValues" | "validate"
> {
  initialValues: T;
  schema: z.ZodType;
}

export const useForm = <T extends Record<string, unknown>>({
  initialValues,
  schema,
  mode = "uncontrolled",
  ...options
}: UseFormProps<T>) => {
  return useMantineForm<T>({
    ...options,
    mode,
    initialValues,
    validate: zod4Resolver(schema),
  });
};
