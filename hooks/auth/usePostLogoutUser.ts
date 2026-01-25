import axios from "@/lib/axios";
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
    "/auth/logout",
    logoutUser,
  );

  return {
    logoutUser: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
