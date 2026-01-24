import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";

const loginUser = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg, {
    withCredentials: true,
  });
  return response.data;
};

export function usePostLoginUser() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    "/auth/login",
    loginUser,
  );

  return {
    loginUser: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
