import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

interface IArgs {
  id: string;
  status: string;
}

const changeStatus = async (
  url: string,
  {
    arg,
  }: {
    arg: IArgs;
  },
) => {
  const response = await axios.patch(
    `/appointment/update-status/${arg.id}`,
    {
      status: arg.status,
    },
  );

  return response.data;
};

export function usePatchUpdateAppointmentStatus() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/appointment/update-status`,
    changeStatus,
  );

  return {
    changeAppointmentStatus: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
