import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const bookAppointment = async (
  url: string,
  { arg }: { arg: any },
) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export default function usePostBookAppointment() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/appointment",
    bookAppointment,
  );

  return {
    bookAppointment: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
