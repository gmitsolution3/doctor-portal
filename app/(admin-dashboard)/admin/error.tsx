"use client";

import { useEffect } from "react";
import { DashboardFallback } from "@/components/adminDashboard/DashboardFallback";

/** Route-level error boundary fallback for the admin dashboard. */
export default function AdminDashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin dashboard error:", error);
  }, [error]);

  return (
    <div className="container mx-auto py-8">
      <DashboardFallback
        isError
        title="Unable to load dashboard"
        description="Something went wrong while rendering the dashboard. Please try again."
        onRetry={reset}
      />
    </div>
  );
}
