import { z } from "zod";

export const bulkScheduleSchema = z.object({
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  daysOfWeek: z.array(z.string()).min(1, "Select at least one day"),
  timeWindows: z.array(
    z.object({
      startTime: z.string().min(1, "Start time is required"),
      endTime: z.string().min(1, "End time is required"),
      type: z.enum(["OFFLINE", "ONLINE"]),
    })
  ).min(1, "Add at least one time window"),
});

export type BulkScheduleFormData = z.infer<typeof bulkScheduleSchema>;