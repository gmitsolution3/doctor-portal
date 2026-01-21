import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

type RescheduleArg = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: string;
};

const rescheduleAppointment = async (
  url: string,
  { arg }: { arg: RescheduleArg },
) => {
  const { id, ...restArg } = arg;

  const response = await axios.patch(
    `/appointment/reschedule/${id}`,
    restArg,
  );

  return response.data;
};

export function usePatchRescheduleAppointment() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/appointment/reschedule`,
    rescheduleAppointment,
  );

  return {
    rescheduleAppointment: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
