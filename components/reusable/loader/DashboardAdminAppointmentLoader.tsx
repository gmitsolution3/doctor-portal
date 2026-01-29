import React from "react";

export default function DashboardAdminAppointmentLoader() {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-muted/30 p-4">
      {/* Avatar with inner circle */}
      <div className="h-12 w-12 bg-gray-200 rounded-full animate-pulse flex items-center justify-center">
        <div className="h-8 w-8 bg-gray-300 rounded-full"></div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {/* Name skeleton with variable width */}
          <div
            className="h-5 bg-gray-200 rounded animate-pulse"
            style={{ width: "60%" }}
          ></div>
          {/* Status badge skeleton */}
          <div className="h-5 w-20 bg-gray-200 rounded-full animate-pulse"></div>
        </div>

        <div className="flex items-center gap-3 mt-1">
          {/* Time with icon */}
          <div className="flex items-center gap-1">
            <div className="h-3.5 w-3.5 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="h-3.5 w-24 bg-gray-200 rounded animate-pulse"></div>
          </div>

          {/* Appointment type */}
          <div className="flex items-center gap-1">
            <div className="h-3.5 w-3.5 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="h-3.5 w-28 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Desktop badge */}
      <div className="hidden sm:inline-flex h-6 w-16 bg-gray-200 rounded-full animate-pulse"></div>

      {/* More button */}
      <div className="h-8 w-8 bg-gray-200 rounded-lg animate-pulse"></div>
    </div>
  );
}
