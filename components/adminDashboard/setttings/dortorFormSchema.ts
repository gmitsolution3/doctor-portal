import * as z from "zod";

export const formSchema = z.object({
  // Basic Info
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  contactNumber: z.string().min(10, "Invalid phone number"),
  photoUrl: z.string().url("Invalid URL").or(z.literal("")).optional(),
  bio: z.string().min(10, "Bio must be at least 10 characters"),

  // Professional Info
  specialization: z.string().min(2, "Specialization is required"),
  qualifications: z
    .array(z.string())
    .min(1, "At least one qualification is required"),
  designation: z.string().min(2, "Designation is required"),
  department: z.string().min(2, "Department is required"),
  hospital: z.string().min(2, "Hospital is required"),
  experience: z.number().min(0, "Experience must be positive"),

  // Schedule
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  consultationFee: z.number().min(0, "Fee must be positive"),
  sessionDuration: z
    .number()
    .min(5, "Session must be at least 5 minutes"),

  // Locations
  locations: z
    .array(
      z.object({
        geolocation: z.object({
          lat: z.number(),
          long: z.number(),
        }),
        locationInfo: z.object({
          title: z.string().min(1, "Title is required"),
          detail: z.string().min(1, "Detail is required"),
          email: z.string().email("Invalid email"),
          phone: z.string().min(10, "Invalid phone number"),
        }),
        isPrimary: z.boolean(),
      }),
    )
    .min(1, "At least one location is required"),

  // Social Media
  socialProfiles: z.object({
    facebook: z.string().url("Invalid URL").or(z.literal("")),
    linkedin: z.string().url("Invalid URL").or(z.literal("")),
    instagram: z.string().url("Invalid URL").or(z.literal("")),
    twitter: z.string().url("Invalid URL").or(z.literal("")),
  }),
});
