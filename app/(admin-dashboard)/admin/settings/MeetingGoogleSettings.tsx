"use client";

import { Button } from "@/components/ui/button";
import useGetGoogleConnection from "./../../../../hooks/adminDashboard/settings/useGetGoogleConnection";

export default function MeetingGoogleSettings() {
  const { data, isLoading } = useGetGoogleConnection();

  const handleGoogleConnect = () => {
    window.open(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/google/connect`,
      "_blank",
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center my-5">
        <Button disabled={data} onClick={handleGoogleConnect} className="p-6">
          {isLoading ? "Checking..." : data ? "Connected": "Connect google account"}
        </Button>
      </div>
    </div>
  );
}
