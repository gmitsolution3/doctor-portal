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
import { Calendar } from "@/components/ui/calendar";
import {
  AlertCircle,
  Calendar as CalendarIcon,
  Clock,
  User,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import useGetDates from "@/hooks/useGetDates";
import { ITimeWindow, ITimeSlot } from "@/types";
import useGetTimeSlot from "./../../../hooks/useGetTimeSlot";
import { usePatchRescheduleAppointment } from "./../../../hooks/adminDashboard/timeSchedule/usePatchRescheduleAppointment";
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

interface RescheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment | null;
  onSubmit: (
    appointmentId: string,
    newDate: string,
    newStartTime: string,
    newEndTime: string,
    notes?: string,
  ) => Promise<void>;
}

export default function RescheduleModal({
  isOpen,
  onClose,
  appointment,
  onSubmit,
}: RescheduleModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    appointment ? new Date(appointment.date) : undefined,
  );
  const [formatedDate, setFormatedDate] = useState("");

  const [selectedTimeWindow, setSelectedTimeWindow] =
    useState<ITimeWindow | null>(null);

  const [selectedTimeSlot, setSelectedTimeSlot] =
    useState<ITimeSlot | null>(null);

  useEffect(() => {
    if (appointment && isOpen) {
      setSelectedDate(new Date(appointment.date));
      setSelectedTimeWindow(null);
    }
  }, [appointment, isOpen]);

  useEffect(() => {
    if (selectedDate) {
      const formatted = format(selectedDate, "yyyy-MM-dd");

      setFormatedDate(formatted);
      setSelectedTimeWindow(null);
      setSelectedTimeSlot(null);
    }
  }, [selectedDate]);

  const { data: dates, isLoading: isDateLoading } = useGetDates(
    appointment?.type as "ONLINE" | "OFFLINE",
  );

  const { data: timeSlots, isLoading: isTimeSlotLoading } =
    useGetTimeSlot({
      date: selectedTimeWindow?.date as string,
      type: selectedTimeWindow?.type as string,
      startTime: selectedTimeWindow?.startTime as string,
      endTime: selectedTimeWindow?.endTime as string,
    });

  const { rescheduleAppointment, isLoading: isReschedulingLoading } =
    usePatchRescheduleAppointment();

  const timeWindowsForSelectedDate =
    dates?.timeWindow?.filter(
      (window: ITimeWindow) => window.date === formatedDate,
    ) || [];

  const timeSlotList = timeSlots?.data || [];

  const formatTime = (time24: string) => {
    const [hourStr, minuteStr] = time24.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    const period = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;

    return `${displayHour}:${minute.toString().padStart(2, "0")} ${period}`;
  };

  const formatDateForDisplay = (date: Date) => {
    return format(date, "EEEE, MMMM dd, yyyy");
  };

  const getTypeBadge = () => {
    const typeConfig = {
      ONLINE: {
        color: "bg-green-100 text-green-800",
        label: "Online",
      },
      OFFLINE: {
        color: "bg-blue-100 text-blue-800",
        label: "Offline",
      },
    };

    const config = typeConfig[appointment!.type] || typeConfig.ONLINE;
    return (
      <Badge variant="outline" className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        id: appointment?._id as string,
        date: formatedDate as string,
        startTime: selectedTimeSlot?.start as string,
        endTime: selectedTimeSlot?.end as string,
        type: selectedTimeWindow?.type as string,
      };

      const res = await rescheduleAppointment(payload);

      if (res.success) {
        toast.success(res.message);

        mutate(
          (key) =>
            typeof key === "string" && key.startsWith("/appointment"),
        );
        onClose();
      }
    } catch (error) {
      console.error("Error rescheduling appointment:", error);
    }
  };

  const isDateDisabled = (date: Date) => {
    // Disable past dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  if (!appointment) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <ScrollArea className="h-200 sm:max-w-lg rounded-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <RefreshCw className="h-5 w-5" />
              Reschedule Appointment
            </DialogTitle>
            <DialogDescription>
              Select a new date and time for this appointment
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Current Appointment Details */}
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {appointment.patientName}
                  </span>
                </div>
                {getTypeBadge()}
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-1">
                  <CalendarIcon className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Current Date:
                  </span>
                  <span className="font-medium">
                    {formatDateForDisplay(new Date(appointment.date))}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Current Time:
                  </span>
                  <span className="font-medium">
                    {formatTime(appointment?.startTime)} -{" "}
                    {formatTime(appointment?.endTime)}
                  </span>
                </div>
              </div>
            </div>

            <Separator />

            {/* New Schedule Selection */}
            <div className="space-y-6">
              {/* Date Selection */}
              <div className="space-y-3">
                <Label className="font-semibold flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  Select New Date
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Calendar Picker */}
                  <div>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal text-paragraph-primary",
                            !selectedDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate
                            ? format(selectedDate, "PPP")
                            : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-0"
                        align="start"
                      >
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={isDateDisabled}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Selected Date Display */}
                  <div className="flex items-center justify-center p-3 border rounded-md bg-blue-50">
                    {selectedDate ? (
                      <div className="text-center">
                        <p className="font-medium">
                          {format(selectedDate, "EEEE")}
                        </p>
                        <p className="text-2xl font-bold text-blue-600">
                          {format(selectedDate, "dd")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {format(selectedDate, "MMMM yyyy")}
                        </p>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">
                        No date selected
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Time Window Selection */}
              <div className="space-y-3">
                <Label className="font-semibold flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Select Time Window
                </Label>

                {!selectedDate ? (
                  <div className="p-4 border rounded-md text-center text-muted-foreground">
                    Please select a date first to view available time
                    slots
                  </div>
                ) : isDateLoading ? (
                  <div className="p-8 border rounded-md text-center">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-current border-t-transparent mx-auto"></div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Loading available windows...
                    </p>
                  </div>
                ) : timeWindowsForSelectedDate.length === 0 ? (
                  <div className="p-4 border rounded-md text-center">
                    <AlertCircle className="h-6 w-6 mx-auto text-yellow-600 mb-2" />
                    <p className="text-sm">
                      No available time slots for this date
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Please select another date
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {timeWindowsForSelectedDate.map(
                      (window: ITimeWindow) => (
                        <button
                          key={window._id}
                          onClick={() =>
                            setSelectedTimeWindow(window)
                          }
                          className={cn(
                            "p-3 border rounded-md text-left transition-all",
                            "hover:border-primary hover:bg-blue-50",
                            selectedTimeWindow?._id === window._id
                              ? "border-primary bg-blue-50 ring-2 ring-blue-200"
                              : "border-gray-200",
                          )}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">
                              {formatTime(window?.startTime)}
                            </span>
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs border-0",
                                window.type === "ONLINE"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-blue-100 text-blue-800",
                              )}
                            >
                              {window.type}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTime(window?.endTime)}
                          </div>
                        </button>
                      ),
                    )}
                  </div>
                )}
              </div>

              {/* Time Slot Selection */}
              {selectedTimeWindow && (
                <div className="space-y-3">
                  <Label className="font-semibold flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Select Time Slot
                  </Label>

                  {!selectedDate ? (
                    <div className="p-4 border rounded-md text-center text-muted-foreground">
                      Please select a date first to view available
                      time slots
                    </div>
                  ) : isTimeSlotLoading ? (
                    <div className="p-8 border rounded-md text-center">
                      <div className="h-8 w-8 animate-spin rounded-full border-2 border-current border-t-transparent mx-auto"></div>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Loading available time slots...
                      </p>
                    </div>
                  ) : timeSlotList.length === 0 ? (
                    <div className="p-4 border rounded-md text-center">
                      <AlertCircle className="h-6 w-6 mx-auto text-yellow-600 mb-2" />
                      <p className="text-sm">
                        No available time slots for this date
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Please select another date
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {timeSlotList.map((slot: ITimeSlot) => (
                        <button
                          key={`${slot.start}-${slot.end}`}
                          onClick={() => setSelectedTimeSlot(slot)}
                          disabled={slot.disabled}
                          className={cn(
                            "p-3 border rounded-md text-left transition-all",
                            "hover:border-primary hover:bg-blue-50",
                            `${selectedTimeSlot?.start}-${selectedTimeSlot?.end}` ===
                              `${slot.start}-${slot.end}`
                              ? "border-primary bg-blue-50 ring-2 ring-blue-200"
                              : "border-gray-200",
                            slot.disabled &&
                              "opacity-50 cursor-not-allowed bg-gray-100",
                          )}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm">
                              {formatTime(slot?.start)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatTime(slot.end)}
                          </div>
                          {slot.disabled && (
                            <div className="mt-2 text-xs text-red-600">
                              Unavailable
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Selected Slot Preview */}
              {selectedTimeSlot && (
                <div className="p-4 border border-green-200 bg-green-50 rounded-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-green-800">
                        New Appointment Time
                      </p>
                      <p className="text-sm text-green-700">
                        {selectedDate &&
                          formatDateForDisplay(selectedDate)}{" "}
                        • {formatTime(selectedTimeSlot.start)} -{" "}
                        {formatTime(selectedTimeSlot.end)}
                      </p>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        "border-0",
                        selectedTimeWindow?.type === "ONLINE"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800",
                      )}
                    >
                      {selectedTimeWindow?.type}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Warning Message */}
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <div className="flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div className="text-sm text-yellow-700">
                    <p className="font-medium">Important Notice</p>
                    <p className="mt-1">
                      Rescheduling will cancel the current appointment
                      and create a new one. The patient will be
                      notified of the change via email.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="space-x-5 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={false}
              className="text-paragraph-primary"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={
                isDateLoading ||
                isTimeSlotLoading ||
                !selectedDate ||
                !selectedTimeSlot
              }
              className="bg-green-600 hover:bg-green-700"
            >
              {false ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
                  Rescheduling...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Confirm Reschedule
                </>
              )}
            </Button>
          </DialogFooter>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
