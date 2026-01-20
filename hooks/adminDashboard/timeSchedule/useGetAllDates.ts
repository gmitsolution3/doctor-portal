import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export default function useGetAllDates(type: string) {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/doctor-availability/all-dates?type=${type}`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
