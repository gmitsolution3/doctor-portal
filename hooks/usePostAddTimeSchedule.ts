import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const addTimeSchedule = async (
  url: string,
  { arg }: { arg: any },
) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostAddTimeSchedule() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/doctor-availability",
    addTimeSchedule,
  );

  return {
    addTimeSchedule: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
