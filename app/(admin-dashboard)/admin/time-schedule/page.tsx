"use client";

import Container from "@/components/reusable/Container";
import useGetAllDates from "@/hooks/adminDashboard/timeSchedule/useGetAllDates";
import { useState, useEffect } from "react";
import TimeScheduleTable from "@/components/adminDashboard/timeSchedule/TimeScheduleTable";
import { TimeScheduleModal } from "@/components/modal/timeScheduleModal/TimeScheduleModal";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Plus, Calendar, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ITimeWindow } from "@/types";
import { toast } from "sonner";
import { TimeScheduleFormData } from "@/components/modal/timeScheduleModal/timeSchedule.schema";
import { usePostAddTimeSchedule } from "@/hooks/adminDashboard/timeSchedule/usePostAddTimeSchedule";
import { BulkScheduleModal } from "@/components/modal/timeScheduleBulkModal/timeScheduleBulk.modal";
import { BulkScheduleFormData } from "@/components/modal/timeScheduleBulkModal/timeScheduleBulk.schema";
import { usePostAddTimeScheduleBulk } from "@/hooks/adminDashboard/timeSchedule/usePostAddTimeScheduleBulk";

export default function TimeSchedule() {
  const [scheduleType, setScheduleType] = useState("OFFLINE");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);

  const { addTimeSchedule, isLoading: isSubmittingAddTime } =
    usePostAddTimeSchedule();

  const { addTimeScheduleBulk, isLoading: isSubmittingAddTimeBulk } =
    usePostAddTimeScheduleBulk();

  const { data, isLoading, isError, refetch } =
    useGetAllDates(scheduleType);

  useEffect(() => {
    refetch();
  }, [scheduleType, refetch]);

  const handleBulkAddSchedule = () => {
    setIsBulkModalOpen(true);
  };

  const handleAddSchedule = () => {
    setIsModalOpen(true);
  };

  const handleScheduleTypeChange = (value: string) => {
    setScheduleType(value);
  };

  const handleSubmitSchedule = async (data: TimeScheduleFormData) => {
    try {
      const res = await addTimeSchedule(data);

      if (res.success) {
        toast.success(res.message);
        setIsModalOpen(false);
        refetch();
      }
    } catch (error) {
      console.error("Error saving schedule:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        (error as any).response?.data?.message
      ) {
        toast.error((error as any).response.data.message);
      } else {
        toast.error("An unexpected error occurred");
      }
    }
  };

  const handleSubmitBulkSchedule = async (
    data: BulkScheduleFormData,
  ) => {
    try {
      const res = await addTimeScheduleBulk(data);

      if (res.success) {
        toast.success(res.message);
        setIsBulkModalOpen(false);
        refetch();
      }
    } catch (error) {
      console.error("Error saving schedule:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "response" in error &&
        (error as any).response?.data?.message
      ) {
        toast.error((error as any).response.data.message);
      } else {
        toast.error("An unexpected error occurred");
      }
    }
  };

  return (
    <main>
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Time Schedule Dashboard
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Manage time schedule for all appointment slots
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Button
              className="w-full sm:w-auto"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Time Schedule
            </Button>

            <Button
              variant="outline"
              className="w-full sm:w-auto text-paragraph-primary"
              onClick={() => setIsBulkModalOpen(true)}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Add Bulk
            </Button>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Schedules
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  data?.length
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Active
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  data?.filter((a: ITimeWindow) => a.isActive).length
                )}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant={
                  scheduleType === "OFFLINE" ? "default" : "secondary"
                }
                className={
                  scheduleType === "OFFLINE"
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "bg-green-500 hover:bg-green-600 text-white"
                }
              >
                {scheduleType}
              </Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Upcoming
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">
                {isLoading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  data?.filter(
                    (a: ITimeWindow) => new Date(a.date) > new Date(),
                  ).length
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            <div>
              <CardTitle>All Schedules</CardTitle>
              <CardDescription className="mt-2">
                View and manage time schedule for appointment slots.
                Total: {data?.length} schedules
              </CardDescription>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <Select
                value={scheduleType}
                onValueChange={handleScheduleTypeChange}
              >
                <SelectTrigger className="w-full sm:w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Select type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OFFLINE">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-blue-500" />
                      Offline
                    </div>
                  </SelectItem>
                  <SelectItem value="ONLINE">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      Online
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                disabled={isLoading}
                className="text-paragraph-primary"
              >
                {isLoading ? (
                  <RefreshCw className="animate-spin" />
                ) : (
                  <RefreshCw />
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                <p className="text-muted-foreground">
                  Loading {scheduleType.toLowerCase()} schedules...
                </p>
              </div>
            ) : isError ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="rounded-full h-12 w-12 bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 text-2xl">!</span>
                </div>
                <p className="text-red-600">
                  Error loading schedules
                </p>
                <Button variant="outline" onClick={() => refetch()}>
                  Try Again
                </Button>
              </div>
            ) : data.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 space-y-4">
                <div className="rounded-full h-12 w-12 bg-gray-100 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-gray-400" />
                </div>
                <p className="text-muted-foreground">
                  No {scheduleType.toLowerCase()} schedules found
                </p>
                <Button onClick={handleAddSchedule}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add {scheduleType} Time Schedule
                </Button>
              </div>
            ) : (
              <TimeScheduleTable data={data} />
            )}
          </CardContent>
        </Card>
      </Container>

      {/* Add schedule modal */}
      <TimeScheduleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitSchedule}
        isLoading={isSubmittingAddTime}
      />

      {/* Add bulk schedule modal */}
      <BulkScheduleModal
        isOpen={isBulkModalOpen}
        onClose={() => setIsBulkModalOpen(false)}
        onSubmit={handleSubmitBulkSchedule}
        isLoading={isSubmittingAddTimeBulk}
      />
    </main>
  );
}
