import axios from "@/lib/axios";
import useSWR from "swr";

interface IQuery {
  type: string;
  status: string;
  isPaid: boolean | string;
}

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export function useGetAllAppointments(query: IQuery) {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/appointment?type=${query.type}&status=${query.status}&isPaid=${query.isPaid}`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
