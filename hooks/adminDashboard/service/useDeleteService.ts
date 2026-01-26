import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

type DeleteArgs = {
  id: string;
};

const deleteService = async (
  url: string,
  { arg }: { arg: DeleteArgs },
) => {
  const response = await axios.delete(`/doctor-service/${arg.id}`);

  return response.data;
};

export function useDeleteService() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-service-delete`,
    deleteService,
  );

  return {
    deleteService: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
