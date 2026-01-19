"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { CalendarIcon, Loader2, Plus, Trash2 } from "lucide-react";

import { BulkScheduleFormData, bulkScheduleSchema } from "./timeScheduleBulk.schema";

interface BulkScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: BulkScheduleFormData) => Promise<void>;
  isLoading?: boolean;
}

const DAYS_OF_WEEK = [
  { value: "SUN", label: "Sunday" },
  { value: "MON", label: "Monday" },
  { value: "TUE", label: "Tuesday" },
  { value: "WED", label: "Wednesday" },
  { value: "THU", label: "Thursday" },
  { value: "FRI", label: "Friday" },
  { value: "SAT", label: "Saturday" },
];

export function BulkScheduleModal({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
}: BulkScheduleModalProps) {
  const form = useForm<BulkScheduleFormData>({
    resolver: zodResolver(bulkScheduleSchema),
    defaultValues: {
      startDate: format(new Date(), "yyyy-MM-dd"),
      endDate: format(new Date(), "yyyy-MM-dd"),
      daysOfWeek: [],
      timeWindows: [
        { startTime: "10 AM", endTime: "12 PM", type: "OFFLINE" },
      ],
    },
  });

  const handleSubmit = async (data: BulkScheduleFormData) => {
    await onSubmit(data);
  };

  const addTimeWindow = () => {
    const currentTimeWindows = form.getValues("timeWindows");
    form.setValue("timeWindows", [
      ...currentTimeWindows,
      { startTime: "10 AM", endTime: "12 PM", type: "OFFLINE" },
    ]);
  };

  const removeTimeWindow = (index: number) => {
    const currentTimeWindows = form.getValues("timeWindows");
    if (currentTimeWindows.length > 1) {
      const updated = currentTimeWindows.filter(
        (_, i) => i !== index,
      );
      form.setValue("timeWindows", updated);
    }
  };

  const updateTimeWindow = (
    index: number,
    field: string,
    value: string,
  ) => {
    const currentTimeWindows = form.getValues("timeWindows");
    const updated = [...currentTimeWindows];
    updated[index] = { ...updated[index], [field]: value };
    form.setValue("timeWindows", updated);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Bulk Time Schedules</DialogTitle>
          <DialogDescription>
            Create multiple schedules across a date range for selected
            days.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-6"
          >
            {/* Date Range */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Start Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal text-paragraph-primary",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            {field.value ? (
                              format(new Date(field.value), "PPP")
                            ) : (
                              <span>Pick start date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-0"
                        align="start"
                      >
                        <Calendar
                          mode="single"
                          selected={
                            field.value
                              ? new Date(field.value)
                              : undefined
                          }
                          onSelect={(date) =>
                            field.onChange(
                              date ? format(date, "yyyy-MM-dd") : "",
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>End Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal text-paragraph-primary",
                              !field.value && "text-muted-foreground",
                            )}
                          >
                            {field.value ? (
                              format(new Date(field.value), "PPP")
                            ) : (
                              <span>Pick end date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-auto p-0"
                        align="start"
                      >
                        <Calendar
                          mode="single"
                          selected={
                            field.value
                              ? new Date(field.value)
                              : undefined
                          }
                          onSelect={(date) =>
                            field.onChange(
                              date ? format(date, "yyyy-MM-dd") : "",
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Days of Week */}
            <FormField
              control={form.control}
              name="daysOfWeek"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Days of Week</FormLabel>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-2">
                    {DAYS_OF_WEEK.map((day) => (
                      <div
                        key={day.value}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={`day-${day.value}`}
                          checked={field.value?.includes(day.value)}
                          onCheckedChange={(checked) => {
                            const updated = checked
                              ? [...field.value, day.value]
                              : field.value.filter(
                                  (value) => value !== day.value,
                                );
                            field.onChange(updated);
                          }}
                        />
                        <label
                          htmlFor={`day-${day.value}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {day.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Time Windows */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <FormLabel>Time Windows</FormLabel>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addTimeWindow}
                  className="text-paragraph-primary"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Time Window
                </Button>
              </div>

              {form.watch("timeWindows").map((window, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 mb-4 space-y-4"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">
                      Time Window #{index + 1}
                    </span>
                    {form.watch("timeWindows").length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeTimeWindow(index)}
                        className="h-8 w-8 p-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Start Time
                      </label>
                      <Input
                        placeholder="e.g., 10 AM"
                        value={window.startTime}
                        onChange={(e) =>
                          updateTimeWindow(
                            index,
                            "startTime",
                            e.target.value,
                          )
                        }
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        End Time
                      </label>
                      <Input
                        placeholder="e.g., 5 PM"
                        value={window.endTime}
                        onChange={(e) =>
                          updateTimeWindow(
                            index,
                            "endTime",
                            e.target.value,
                          )
                        }
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Type
                      </label>
                      <Select
                        value={window.type}
                        onValueChange={(
                          value: "OFFLINE" | "ONLINE",
                        ) => updateTimeWindow(index, "type", value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="OFFLINE">
                            Offline
                          </SelectItem>
                          <SelectItem value="ONLINE">
                            Online
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}
              <FormMessage>
                {form.formState.errors.timeWindows?.message}
              </FormMessage>
            </div>

            {/* Preview Info */}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-medium mb-2">Preview</h4>
              <p className="text-sm text-muted-foreground">
                This will create schedules for{" "}
                {form.watch("daysOfWeek")?.length || 0} days per week
                from{" "}
                {form.watch("startDate")
                  ? format(
                      new Date(form.watch("startDate")),
                      "MMM dd, yyyy",
                    )
                  : "__"}
                to{" "}
                {form.watch("endDate")
                  ? format(
                      new Date(form.watch("endDate")),
                      "MMM dd, yyyy",
                    )
                  : "__"}
                with {form.watch("timeWindows")?.length || 0} time
                window(s) per day.
              </p>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
                className="text-paragraph-primary"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Schedules...
                  </>
                ) : (
                  "Create Bulk Schedules"
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
