import axios from "axios";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";
import { toast } from "sonner";

const logoutUser = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg, {
    withCredentials: true,
  });
  
  mutate("/auth/me");
  return response.data;
};

export function usePostLogoutUser() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/logout`,
    logoutUser,
  );

  return {
    logoutUser: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
