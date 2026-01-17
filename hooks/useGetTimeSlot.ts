import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data);

export default function useGetTimeSlot({
  date,
  type,
  startTime,
  endTime,
}: {
  date: string | null;
  type: string;
  startTime: string;
  endTime: string;
}) {
  const { data, error, isLoading } = useSWR(
    `/doctor-availability/slots/generate?date=${date}&type=${type}&startTime=${startTime}&endTime=${endTime}`,
    fetcher
  );

  return {
    data,
    isLoading,
    isError: error,
  };
}
