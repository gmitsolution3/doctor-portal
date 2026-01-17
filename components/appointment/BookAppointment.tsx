"use client";
import { useState } from "react";
import useGetDates from "@/hooks/useGetDates";
import { Button } from "@/components/ui/button";
import useGetTimeSlot from "@/hooks/useGetTimeSlot";
import { to12Hour } from "../../lib/timeFormater";

import DateLoader from "@/components/reusable/loader/DateLoader";
import TimeLoader from "@/components/reusable/loader/TimeLoader";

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
    null
  );
  const [selectedTimeWindow, setSelectedTimeWindow] = useState({});
  const [selectedTimeSlot, setSelectedTimeSlot] = useState({});

  const currentDate = new Date();
  const currentMonthName = monthNames[currentDate.getMonth()];

  const { data, isLoading } = useGetDates("OFFLINE");

  const { data: timeSlotData, isLoading: isTimeSlotLoading } =
    useGetTimeSlot({
      date: selectedDate,
      type: "OFFLINE",
      startTime: selectedTimeWindow!.startTime,
      endTime: selectedTimeWindow!.endTime,
    });

  const dates = data?.dates || [];
  const timeWindows = data?.timeWindow || [];
  const timeSlots = timeSlotData?.data || [];

  const timeWindowForSelectedDate = timeWindows.filter(
    (tw: any) => tw.date === selectedDate
  );

  const getDay = (dateString: string) => {
    return parseInt(dateString.split("-")[2]);
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
  };

  const handleTimeWindowClick = (timeWindow: any) => {
    setSelectedTimeWindow(timeWindow);
  };

  const handleTimeSlotClick = (timeSlot: any) => {
    setSelectedTimeSlot(timeSlot);
  };

  console.log(selectedTimeSlot);

  return (
    <div className="flex items-center justify-between">
      <div className="basis-2/5">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold text-heading-primary">
            Select Date
          </h3>
          <p className="text-paragraph-secondary">
            {currentMonthName} {currentDate.getFullYear()}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {isLoading ? (
            <>
              {Array.from({ length: 7 }).map((_, index) => (
                <DateLoader key={index} />
              ))}
            </>
          ) : (
            dates.map((date: string) => (
              <Button
                key={date}
                variant="outline"
                onClick={() => handleDateClick(date)}
                className={`w-12 h-14 rounded-t-lg rounded-b-lg font-medium text-sm transition-colors border-[#E0E0E0] ${
                  selectedDate === date
                    ? "bg-primary hover:bg-primary"
                    : "hover:bg-transparent"
                } shadow-none hover:shadow-md `}
              >
                <span
                  className={`bg-[#F7F7F7] ${
                    selectedDate === date
                      ? "text-primary"
                      : "text-paragraph-third"
                  } p-2 rounded-full`}
                >
                  {getDay(date)}
                </span>
              </Button>
            ))
          )}
        </div>

        {timeWindowForSelectedDate.length > 0 && (
          <div className="mt-10">
            <div className="flex gap-2 flex-wrap">
              {isLoading ? (
                <>
                  {Array.from({ length: 3 }).map((_, index) => (
                    <TimeLoader key={index} />
                  ))}
                </>
              ) : (
                timeWindowForSelectedDate.map((timeWindow: any) => (
                  <Button
                    key={timeWindow._id}
                    onClick={() => handleTimeWindowClick(timeWindow)}
                    variant="outline"
                    className={`rounded-t-lg rounded-b-lg border-[#E0E0E0] shadow-none text-paragraph-third ${
                      selectedTimeWindow._id === timeWindow._id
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
                    `${selectedTimeSlot.start}-${selectedTimeSlot.end}` ===
                    `${slot.start}-${selectedTimeSlot.end}`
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

      <div></div>
    </div>
  );
}

/**
 * 
 * ${
                    selectedTimeWindow._id === timeWindow._id
                      ? "bg-primary hover:bg-primary hover:text-white text-white"
                      : "hover:bg-transparent hover:text-paragraph-primary"
                  }
 */
