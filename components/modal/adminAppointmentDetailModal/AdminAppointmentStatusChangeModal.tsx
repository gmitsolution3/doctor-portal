"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import {
  Calendar,
  Clock,
  User,
  AlertCircle,
  CheckCircle,
  XCircle,
  Clock4,
} from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { usePatchUpdateAppointmentStatus } from "@/hooks/adminDashboard/appointments/usePatchUpdateAppointmentStatus";
import { mutate } from "swr";
import { toast } from "sonner";

interface Appointment {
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
  patientDateOfBirth: string;
  patientProblem: string;
  consultationFee: number;
  isPaid: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ChangeStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
}

export default function AdminAppointmentChangeStatusModal({
  isOpen,
  onClose,
  appointment,
}: ChangeStatusModalProps) {
  const [newStatus, setNewStatus] = useState<string>(
    appointment?.status || "BOOKED",
  );

  const { changeAppointmentStatus, isLoading } =
    usePatchUpdateAppointmentStatus();

  if (!appointment) return null;

  const formatTime = (time24: string) => {
    const [hourStr, minuteStr] = time24.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const getStatusConfig = (status: string) => {
    const statusConfig = {
      BOOKED: {
        color: "bg-blue-100 text-blue-800",
        label: "Booked",
        icon: Clock4,
      },
      COMPLETED: {
        color: "bg-green-100 text-green-800",
        label: "Completed",
        icon: CheckCircle,
      },
      CANCELLED: {
        color: "bg-red-100 text-red-800",
        label: "Cancelled",
        icon: XCircle,
      },
      PENDING: {
        color: "bg-yellow-100 text-yellow-800",
        label: "Pending",
        icon: Clock,
      },
    };

    return (
      statusConfig[status as keyof typeof statusConfig] ||
      statusConfig.BOOKED
    );
  };

  const handleSubmit = async () => {
    if (!appointment || newStatus === appointment.status) {
      onClose();
      return;
    }

    const res = await changeAppointmentStatus({
      id: appointment._id,
      status: newStatus,
    });

    if (res.success) {
      toast.success(res.message);

      mutate(
        (key) =>
          typeof key === "string" && key.startsWith("/appointment"),
      );
      onClose();
    }
  };

  const currentStatusConfig = getStatusConfig(appointment.status);
  const CurrentStatusIcon = currentStatusConfig.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Change Appointment Status
          </DialogTitle>
          <DialogDescription>
            Update the status of this appointment
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Appointment Summary */}
          <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">
                  {appointment.patientName}
                </span>
              </div>
              <Badge
                variant="outline"
                className={`${currentStatusConfig.color} border-0`}
              >
                <CurrentStatusIcon className="h-3 w-3 mr-1" />
                {currentStatusConfig.label}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Date:</span>
                <span>
                  {format(new Date(appointment.date), "MMM dd")}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">Time:</span>
                <span>{formatTime(appointment.startTime)}</span>
              </div>
            </div>

            <div className="text-sm">
              <span className="text-muted-foreground">Type:</span>
              <Badge
                variant="outline"
                className={`ml-2 border-0 ${appointment.type === "ONLINE" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}`}
              >
                {appointment.type}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Status Selection */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="status" className="font-semibold">
                Select New Status
              </Label>
              <RadioGroup
                value={newStatus}
                onValueChange={setNewStatus}
                className="grid grid-cols-2 gap-3"
              >
                {["BOOKED", "COMPLETED", "CANCELLED", "PENDING"].map(
                  (status) => {
                    const config = getStatusConfig(status);
                    const Icon = config.icon;
                    const isCurrent = status === appointment.status;

                    return (
                      <div key={status}>
                        <RadioGroupItem
                          value={status}
                          id={`status-${status}`}
                          className="peer sr-only"
                          disabled={isCurrent}
                        />
                        <Label
                          htmlFor={`status-${status}`}
                          className={`flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary ${isCurrent ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                        >
                          <Icon
                            className={`h-6 w-6 mb-2 ${config.color.replace("bg-", "text-").replace("100", "600")}`}
                          />
                          <span className="font-medium">
                            {config.label}
                          </span>
                          {isCurrent && (
                            <span className="text-xs text-muted-foreground mt-1">
                              Current
                            </span>
                          )}
                        </Label>
                      </div>
                    );
                  },
                )}
              </RadioGroup>
            </div>

            {/* Warning Messages */}
            {newStatus === "BOOKED" && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-700">
                    <p className="font-medium">Marking as BOOKED</p>
                    <p className="mt-1">
                      This will mark the appointment as booked. Make
                      sure all consultation notes are properly
                      documented.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Warning Messages */}
            {newStatus === "CANCELLED" && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 mt-0.5" />
                  <div className="text-sm text-red-700">
                    <p className="font-medium">
                      Warning: Cancelling Appointment
                    </p>
                    <p className="mt-1">
                      This action will cancel the appointment and
                      notify the patient. This action cannot be
                      undone.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {newStatus === "COMPLETED" &&
              appointment.status !== "COMPLETED" && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                    <div className="text-sm text-green-700">
                      <p className="font-medium">
                        Marking as Completed
                      </p>
                      <p className="mt-1">
                        This will mark the appointment as completed.
                        Make sure all consultation notes are properly
                        documented.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            {newStatus === "PENDING" &&
              appointment.status !== "PENDING" && (
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                    <div className="text-sm text-yellow-700">
                      <p className="font-medium">
                        Marking as PENDING
                      </p>
                      <p className="mt-1">
                        This will mark the appointment as completed.
                        Make sure all consultation notes are properly
                        documented.
                      </p>
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>

        <DialogFooter className="space-x-5 sm:gap-0">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="text-paragraph-primary"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || newStatus === appointment.status}
            className={
              newStatus === "CANCELLED"
                ? "bg-red-600 hover:bg-red-700"
                : newStatus === "COMPLETED"
                  ? "bg-green-600 hover:bg-green-700"
                  : ""
            }
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                Updating...
              </>
            ) : (
              `Update to ${getStatusConfig(newStatus).label}`
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
