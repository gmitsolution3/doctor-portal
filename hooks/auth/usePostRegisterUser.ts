import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const registerUser = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg);
  return response.data;
};

export function usePostRegisterUser() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/auth/register",
    registerUser,
  );

  return {
    registerUser: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
