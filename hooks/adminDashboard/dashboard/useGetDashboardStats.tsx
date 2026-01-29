import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export function useGetDashboardStats() {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/dashboard/statistic`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
