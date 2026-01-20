import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

type DeleteArgs = {
  id: string;
};

const toggleAvailability = async (
  url: string,
  { arg }: { arg: DeleteArgs },
) => {
  const response = await axios.delete(
    `/doctor-availability/${arg.id}/delete`,
  );

  return response.data;
};

export function useDeleteDateAvailability() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-availability-delete`,
    toggleAvailability,
  );

  return {
    deleteAvailability: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
