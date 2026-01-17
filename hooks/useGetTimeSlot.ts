import axios from "@/lib/axios";
import useSWR from "swr";

const fetcher = (url: string) =>
  axios.get(url).then((res) => res.data);

interface Params {
  date: string | null;
  type: string;
  startTime: string | null;
  endTime: string | null;
}

export default function useGetTimeSlot({
  date,
  type,
  startTime,
  endTime,
}: Params) {
  const shouldFetch =
    Boolean(date) && Boolean(startTime) && Boolean(endTime);

  const { data, error, isLoading } = useSWR(
    shouldFetch
      ? ["doctor-time-slots", date, type, startTime, endTime]
      : null,
    () =>
      fetcher(
        `/doctor-availability/slots/generate?date=${date}&type=${type}&startTime=${startTime}&endTime=${endTime}`
      )
  );

  return {
    data,
    isLoading,
    isError: Boolean(error),
    error,
  };
}
