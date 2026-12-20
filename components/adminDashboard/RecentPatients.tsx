"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useGetDashboardTodaysTimeSchedule } from "./../../hooks/adminDashboard/dashboard/useGetDashboardTodaysTimeSchedule";
import { to12Hour } from "./../../lib/timeFormater";
import { Badge } from "@/components/ui/badge";
import { cn } from "./../../lib/utils";
import { Clock } from "lucide-react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);
const TZ = "Asia/Dhaka";

import { ITimeWindow } from "@/types";
import { DashboardFallback } from "./DashboardFallback";

export function RecentPatients() {
  const { data, isLoading, isError, refetch } =
    useGetDashboardTodaysTimeSchedule();

  const now = dayjs().tz(TZ);

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">
          Todays Time Schedule
        </CardTitle>
      </CardHeader>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="p-3 border rounded-md bg-white animate-pulse"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="h-5 w-16 bg-gray-200 rounded"></div>
                <div className="h-5 w-10 bg-gray-200 rounded-full"></div>
              </div>

              <div className="flex items-center gap-1">
                <div className="h-3 w-3 bg-gray-200 rounded-full"></div>
                <div className="h-3.5 w-12 bg-gray-200 rounded"></div>
              </div>

              <div className="mt-2 h-3 w-16 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      ) : isError || !data || data.length === 0 ? (
        <CardContent>
          <DashboardFallback
            isError={Boolean(isError)}
            icon={isError ? undefined : Clock}
            title={
              isError ? "Failed to load schedule" : "No time slots today"
            }
            description={
              isError
                ? "Could not fetch today's time schedule."
                : "No time slots are scheduled for today."
            }
            onRetry={isError ? () => refetch() : undefined}
          />
        </CardContent>
      ) : (
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {data.map((slot: ITimeWindow) => {
            const slotTime = dayjs.tz(
              `${slot.date} ${slot.endTime}`,
              "YYYY-MM-DD HH:mm",
              TZ,
            );

            const isDisabled = slotTime.isBefore(now);

            return (
              <div
                key={slot._id}
                className={cn(
                  "p-3 border rounded-md text-left transition-all",
                  "hover:border-primary hover:bg-blue-50",
                  (!slot.isActive || isDisabled) &&
                    "opacity-50 cursor-not-allowed bg-gray-100",
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium">
                    {to12Hour(slot.startTime)}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs border-0",
                      slot.type === "ONLINE"
                        ? "bg-green-100 text-green-800"
                        : "bg-blue-100 text-blue-800",
                    )}
                  >
                    {slot.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {to12Hour(slot.endTime)}
                </div>
                {(!slot.isActive || isDisabled) && (
                  <div className="mt-2 text-xs text-red-600">
                    {!slot.isActive ? "Disabled" : "Unavailable"}
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      )}
    </Card>
  );
}
