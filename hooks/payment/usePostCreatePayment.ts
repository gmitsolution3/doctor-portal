import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const createPayment = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostCreatePayment() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/payment/create-payment`,
    createPayment,
  );

  return {
    createPayment: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
