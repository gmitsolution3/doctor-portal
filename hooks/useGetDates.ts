import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export default function useGetDates(type: string) {
  const { data, error, isLoading, mutate } = useSWR(
    `/doctor-availability/dates?type=${type}`,
    fetcher
  );

  return {
    data,
    isLoading,
    isError: error,
    refetch: mutate
  };
}
