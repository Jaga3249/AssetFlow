import useSWRMutation, { type SWRMutationConfiguration } from "swr/mutation";

interface UseMutationProps<TData, TVariables> extends Omit<
  SWRMutationConfiguration<TData, Error, string[], TVariables>,
  "fetcher"
> {
  key: string[];
  mutationFn: (payload: TVariables) => Promise<TData>;
}

export const useMutation = <TData, TVariables>({
  key,
  mutationFn,
  ...options
}: UseMutationProps<TData, TVariables>) => {
  return useSWRMutation<TData, Error, string[], TVariables>(
    key,
    (_, { arg }) => mutationFn(arg),
    options,
  );
};
