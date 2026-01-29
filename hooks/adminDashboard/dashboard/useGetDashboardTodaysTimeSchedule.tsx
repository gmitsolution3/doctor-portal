import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export function useGetDashboardTodaysTimeSchedule() {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/dashboard/todays-time-schedule`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
