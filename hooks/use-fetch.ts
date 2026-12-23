import useSWR, { type SWRConfiguration } from "swr";

interface UseFetchProps<TData> extends Omit<
  SWRConfiguration<TData, Error>,
  "suspense"
> {
  key: string[] | null;
  fetchFn: () => Promise<TData>;
  suspense?: boolean;
}

export const useFetch = <TData>({
  key,
  fetchFn,
  suspense = false,
  ...options
}: UseFetchProps<TData>) => {
  return useSWR<TData, Error>(key, fetchFn, {
    suspense,
    ...options,
  });
};
