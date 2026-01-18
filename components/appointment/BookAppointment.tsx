"use client";
import { useState } from "react";
import useGetDates from "@/hooks/useGetDates";
import { Button } from "@/components/ui/button";
import { to12Hour } from "../../lib/timeFormater";

import DateLoader from "@/components/reusable/loader/DateLoader";
import TimeLoader from "@/components/reusable/loader/TimeLoader";

import { ITimeWindow, ITimeSlot, IBookData } from "@/types";
import { mutate } from "swr";
import AppointmentForm from "./AppointmentForm";
import useGetTimeSlot from "@/hooks/useGetTimeSlot";
import usePostBookAppointment from "./../../hooks/usePostBookAppointment";

import { RefreshCw } from "lucide-react";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function BookAppointment() {
  const [selectedDate, setSelectedDate] = useState<string | null>(
    null,
  );
  const [selectedTimeWindow, setSelectedTimeWindow] =
    useState<ITimeWindow | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] =
    useState<ITimeSlot | null>(null);

  const currentDate = new Date();
  const currentMonthName = monthNames[currentDate.getMonth()];

  const {
    data: dateData,
    isLoading: isDateLoading,
    isError: isDateError,
    refetch: refetchDates,
  } = useGetDates("OFFLINE");

  const { data: timeSlotData, isLoading: isTimeSlotLoading } =
    useGetTimeSlot({
      date: selectedDate,
      type: "OFFLINE",
      startTime: selectedTimeWindow?.startTime || null,
      endTime: selectedTimeWindow?.endTime || null,
    });

  const {
    bookAppointment,
    error,
    isLoading: isBookAppointmentLoading,
  } = usePostBookAppointment();

  const dates =
    dateData?.dates?.map((date: string) => {
      const d = new Date(date);
      const currentDayOfWeek = d.toLocaleDateString("en-US", {
        weekday: "short",
      });
      return {
        date,
        dayOfWeek: currentDayOfWeek,
      };
    }) || [];
  const timeWindows = dateData?.timeWindow || [];
  const timeSlots = timeSlotData?.data || [];

  const timeWindowForSelectedDate = timeWindows.filter(
    (tw: any) => tw.date === selectedDate,
  );

  const getDay = (dateString: string) => {
    return parseInt(dateString.split("-")[2]);
  };

  const handleDateClick = (date: string) => {
    setSelectedTimeWindow(null);
    setSelectedDate(date);
  };

  const handleTimeWindowClick = (timeWindow: any) => {
    setSelectedTimeWindow(timeWindow);
  };

  const handleTimeSlotClick = (timeSlot: any) => {
    setSelectedTimeSlot(timeSlot);
  };

  const handleBook = async (data: IBookData) => {
    const payload = {
      ...data,
      type: "OFFLINE",
      date: selectedDate,
      startTime: selectedTimeSlot?.start || "",
      endTime: selectedTimeSlot?.end || "",
      consultationFee: 750,
    };

    const res = await bookAppointment(payload);

    if (res.success) {
      mutate([
        "doctor-time-slots",
        selectedDate,
        "OFFLINE",
        selectedTimeWindow?.startTime || "",
        selectedTimeWindow?.endTime || "",
      ]);
    }

    return res;
  };

  return (
    <div className="flex items-start justify-between gap-x-10">
      <div className="basis-2/5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-heading-primary">
            Select Date
          </h3>
          <p className="text-paragraph-secondary">
            {currentMonthName} {currentDate.getFullYear()}
          </p>
        </div>

        {/* <div className="flex gap-2 flex-wrap">
          {isDateLoading ? (
            <>
              {Array.from({ length: 7 }).map((_, index) => (
                <DateLoader key={index} />
              ))}
            </>
          ) : (
            dates.map((data: { date: string; dayOfWeek: string }) => (
              <Button
                key={data.date}
                variant="outline"
                onClick={() => handleDateClick(data.date)}
                className={`w-12 h-20 rounded-3xl font-medium text-sm transition-colors border-[#E0E0E0] flex flex-col ${
                  selectedDate === data.date
                    ? "bg-primary hover:bg-primary"
                    : "hover:bg-transparent"
                } shadow-none hover:shadow-md `}
              >
                <span
                  className={`${selectedDate === data.date ? "text-white" : "text-paragraph-third"}`}
                >
                  {data.dayOfWeek}
                </span>
                <span
                  className={`bg-[#F7F7F7] ${
                    selectedDate === data.date
                      ? "text-primary"
                      : "text-paragraph-third"
                  } p-2 rounded-full`}
                >
                  {getDay(data.date)}
                </span>
              </Button>
            ))
          )}
        </div> */}

        <div className="flex gap-2 flex-wrap">
          {isDateLoading ? (
            <>
              {Array.from({ length: 7 }).map((_, index) => (
                <DateLoader key={index} />
              ))}
            </>
          ) : isDateError ? (
            <div className="flex items-center justify-center w-full p-4">
              <div className="text-center">
                <p className="text-red-500 mb-2">
                  Failed to load dates
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refetchDates}
                  className="text-paragraph-secondary"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry
                </Button>
              </div>
            </div>
          ) : dates.length === 0 ? (
            <>
              {Array.from({ length: 7 }).map((_, index) => (
                <DateLoader key={index} />
              ))}
            </>
          ) : (
            dates?.map(
              (data: { date: string; dayOfWeek: string }) => (
                <Button
                  key={data.date}
                  variant="outline"
                  onClick={() => handleDateClick(data.date)}
                  className={`w-12 h-20 rounded-3xl font-medium text-sm transition-colors border-[#E0E0E0] flex flex-col ${
                    selectedDate === data.date
                      ? "bg-primary hover:bg-primary"
                      : "hover:bg-transparent"
                  } shadow-none hover:shadow-md `}
                >
                  <span
                    className={`${selectedDate === data.date ? "text-white" : "text-paragraph-third"}`}
                  >
                    {data.dayOfWeek}
                  </span>
                  <span
                    className={`bg-[#F7F7F7] ${
                      selectedDate === data.date
                        ? "text-primary"
                        : "text-paragraph-third"
                    } p-2 rounded-full`}
                  >
                    {getDay(data.date)}
                  </span>
                </Button>
              ),
            )
          )}
        </div>

        {timeWindowForSelectedDate.length > 0 && (
          <div className="mt-10">
            <div className="flex gap-2 flex-wrap">
              {isDateLoading ? (
                <>
                  {Array.from({ length: 3 }).map((_, index) => (
                    <TimeLoader key={index} />
                  ))}
                </>
              ) : (
                timeWindowForSelectedDate?.map((timeWindow: any) => (
                  <Button
                    key={timeWindow._id}
                    onClick={() => handleTimeWindowClick(timeWindow)}
                    variant="outline"
                    className={`rounded-t-lg rounded-b-lg border-[#E0E0E0] shadow-none text-paragraph-third ${
                      selectedTimeWindow?._id === timeWindow._id
                        ? "bg-primary hover:bg-primary hover:text-white text-white"
                        : "hover:bg-transparent hover:text-paragraph-primary"
                    }`}
                  >
                    {to12Hour(timeWindow.startTime)} -{" "}
                    {to12Hour(timeWindow.endTime)}
                  </Button>
                ))
              )}
            </div>
          </div>
        )}

        <div className="mt-10">
          {isTimeSlotLoading ? (
            <div className="flex gap-2 flex-wrap">
              {Array.from({ length: 5 }).map((_, index) => (
                <TimeLoader key={index} />
              ))}
            </div>
          ) : (
            <div className="flex gap-2 flex-wrap">
              {timeSlots?.map((slot: any) => (
                <Button
                  key={`${slot.start}-${slot.end}`}
                  disabled={slot.disabled}
                  onClick={() => handleTimeSlotClick(slot)}
                  variant="outline"
                  className={`rounded-t-lg rounded-b-lg border-[#E0E0E0] shadow-none text-paragraph-third ${
                    `${selectedTimeSlot?.start}-${selectedTimeSlot?.end}` ===
                    `${slot.start}-${slot.end}`
                      ? "bg-primary hover:bg-primary hover:text-white text-white"
                      : "hover:bg-transparent hover:text-paragraph-primary"
                  }`}
                >
                  {to12Hour(slot.start, false)} -{" "}
                  {to12Hour(slot.end, false)}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="grow-1">
        <AppointmentForm
          onBook={handleBook}
          isBookAppointmentLoading={isBookAppointmentLoading}
        />
      </div>
    </div>
  );
}
