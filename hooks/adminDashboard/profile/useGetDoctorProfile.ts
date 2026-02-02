import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export default function useGetDoctorProfile() {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/doctor-profile`,
    fetcher,
    {
      dedupingInterval: 300000,
    },
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
