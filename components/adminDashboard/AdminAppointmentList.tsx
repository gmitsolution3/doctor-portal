"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Video, MapPin, MoreVertical, Calendar } from "lucide-react";
import { useGetDashboardTodaysAppointment } from "./../../hooks/adminDashboard/dashboard/useGetDashboardTodaysAppointment";
import { to12Hour } from "@/lib/timeFormater";
import DashboardAdminAppointmentLoader from "../reusable/loader/DashboardAdminAppointmentLoader";
import { DashboardFallback } from "./DashboardFallback";

export interface IAppointment {
  _id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: "ONLINE" | "OFFLINE";
  status: "BOOKED" | "COMPLETED" | "CANCELLED" | "PENDING";
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientGender: "male" | "female" | "other";
  patientDateOfBirth: Date;
  patientProblem: string;
  consultationFee?: number;
  consultationZoomLink?: string;
  isPaid?: boolean;
}

const statusStyles = {
  confirmed:
    "bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-[hsl(var(--success))]/20",
  pending:
    "bg-[hsl(var(--warning))]/10 text-[hsl(var(--warning))] border-[hsl(var(--warning))]/20",
  urgent: "bg-destructive/10 text-destructive border-destructive/20",
};

export function AdminAppointmentsList() {
  const { data, isLoading, isError, refetch } =
    useGetDashboardTodaysAppointment();

  return (
    <Card className="h-full w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold">
          Today's Appointments
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, index) => (
            <DashboardAdminAppointmentLoader key={index} />
          ))
        ) : isError || !data || data.length === 0 ? (
          <DashboardFallback
            isError={Boolean(isError)}
            icon={isError ? undefined : Calendar}
            title={
              isError
                ? "Failed to load appointments"
                : "No appointments today"
            }
            description={
              isError
                ? "Could not fetch today's appointments."
                : "You have no appointments scheduled for today."
            }
            onRetry={isError ? () => refetch() : undefined}
          />
        ) : (
          data.map((appointment: IAppointment) => (
            <div
              key={appointment._id}
              className="flex items-center gap-4 rounded-lg border border-border bg-muted/30 p-4 transition-colors hover:bg-muted/50"
            >
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src={
                    appointment.patientGender === "male"
                      ? "/static/images/male-avatar.jpg"
                      : "/static/images/female-avatar.jpg"
                  }
                  className="object-contain"
                />
                <AvatarFallback className="bg-primary/10 text-primary">
                  {appointment.patientName
                    ?.split(" ")
                    .map((n: string) => n[0])
                    .join("") || "P"}
                </AvatarFallback>
              </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground truncate">
                      {appointment.patientName}
                    </span>
                    <Badge
                      variant="outline"
                      className={
                        statusStyles[
                          appointment.status as keyof typeof statusStyles
                        ]
                      }
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {to12Hour(appointment.startTime)}
                    </span>
                    <span className="flex items-center gap-1">
                      {appointment.type === "ONLINE" ? (
                        <Video className="h-3.5 w-3.5" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" />
                      )}
                      {appointment.type === "ONLINE"
                        ? "Video Call"
                        : "In-person"}
                    </span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className="hidden sm:inline-flex"
                >
                  {appointment.type}
                </Badge>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            ))
        )}
      </CardContent>
    </Card>
  );
}
