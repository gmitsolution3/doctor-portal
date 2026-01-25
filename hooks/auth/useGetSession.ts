"use client";
import useSWR from "swr";
import axios from "@/lib/axios";

export function useGetSession() {
  const { data, isLoading, mutate } = useSWR(
    "/auth/me", // relative to baseURL
    (url) => axios.get(url).then(res => res?.data?.data).catch(() => null)
  );

  return {
    session: data,
    isLoading,
    refreshSession: mutate,
  };
}
