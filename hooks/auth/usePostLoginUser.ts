import axios from "axios";
import useSWRMutation from "swr/mutation";

const loginUser = async (url: string, { arg }: { arg: any }) => {
  const response = await axios.post(url, arg, {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export function usePostLoginUser() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
    loginUser,
  );

  return {
    loginUser: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
