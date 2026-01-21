import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";
import { IDoctorProfile } from "@/types";

const updateProfile = async (
  url: string,
  {
    arg,
  }: {
    arg: IDoctorProfile;
  },
) => {
  const { id, ...restArg } = arg;

  const response = await axios.patch(
    `/doctor-profile/${id}`,
    restArg,
  );

  return response.data;
};

export function usePatchUpdateDoctorProfile() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-profile/update`,
    updateProfile,
  );

  return {
    updateDoctorProfile: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
