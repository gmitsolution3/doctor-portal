import axios from "@/lib/axios";
import useSWR from "swr";

interface IQuery {
  paymentID: string;
}

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data.data);

export function useGetPaymentDetail(query: IQuery) {
  const { data, error, isLoading, mutate, isValidating } = useSWR(
    `/payment/get-detail/${query.paymentID}`,
    fetcher,
  );

  return {
    data,
    isLoading: isLoading || isValidating,
    isError: error,
    refetch: mutate,
  };
}
