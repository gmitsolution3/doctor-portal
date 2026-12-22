import axios from "@/lib/axios";
import useSWRMutation from "swr/mutation";
import { IDoctorProfile } from "@/types";

const createProfile = async (
  _url: string,
  {
    arg,
  }: {
    arg: Omit<IDoctorProfile, "_id" | "id">;
  },
) => {
  const response = await axios.post(`/doctor-profile`, arg);
  return response.data;
};

export function usePostCreateDoctorProfile() {
  const { trigger, data, error, isMutating } = useSWRMutation(
    `/doctor-profile/create`,
    createProfile,
  );

  return {
    createDoctorProfile: trigger,
    data,
    error,
    isLoading: isMutating,
  };
}
