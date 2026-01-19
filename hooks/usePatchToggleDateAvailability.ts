import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

type ToggleArgs = {
  id: string;
};

const toggleAvailability = async (
  url: string,
  { arg }: { arg: ToggleArgs },
) => {
  const response = await axios.patch(
    `/doctor-availability/${arg.id}/toggle-status`,
  );

  return response.data;
};

export function usePatchToggleDateAvailability() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-availability-toggle`,
    toggleAvailability,
  );

  return {
    toggleAvailability: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
