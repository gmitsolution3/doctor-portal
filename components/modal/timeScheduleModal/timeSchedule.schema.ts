import { z } from "zod";

export const timeScheduleSchema = z.object({
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  type: z.enum(["OFFLINE", "ONLINE"]),
});

export type TimeScheduleFormData = z.infer<typeof timeScheduleSchema>;