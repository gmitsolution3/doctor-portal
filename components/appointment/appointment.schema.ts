import * as z from "zod";

export const appointmentSchema = z.object({
  patientName: z.string().min(1, "Patient name is required"),
  patientGender: z.enum(["male", "female", "other"] as const, {
    message: "Please select a gender",
  }),
  patientDateOfBirth: z
    .date()
    .optional()
    .refine((val) => val instanceof Date, {
      message: "Date of birth is required",
    }),
  patientPhone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^\d+$/, "Phone number must contain only digits"),
  patientEmail: z.string().email("Invalid email address"),
  patientProblem: z
    .string()
    .min(10, "Please describe your problem (minimum 10 characters)"),
});
