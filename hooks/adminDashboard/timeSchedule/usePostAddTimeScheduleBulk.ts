import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const addTimeScheduleBulk = async (
  url: string,
  { arg }: { arg: any },
) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostAddTimeScheduleBulk() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/doctor-availability/range",
    addTimeScheduleBulk,
  );

  return {
    addTimeScheduleBulk: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
