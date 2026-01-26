import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const addService = async (
  url: string,
  { arg }: { arg: any },
) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostAddService() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/doctor-service",
    addService,
  );

  return {
    addService: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
