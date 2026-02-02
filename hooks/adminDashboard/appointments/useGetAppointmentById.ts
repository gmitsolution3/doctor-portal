import axios from "@/lib/axios";
import useSWR from "swr";

interface IQuery {
  id: string;
}

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export function useGetAppointmentById(query: IQuery) {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/appointment/${query.id}`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
