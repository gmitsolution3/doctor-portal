import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const executePayment = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostExecutePayment() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/payment/execute-payment`,
    executePayment,
  );

  return {
    executePayment: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
