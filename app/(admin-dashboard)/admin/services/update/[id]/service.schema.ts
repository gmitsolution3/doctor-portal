import { z } from "zod";

// Sub-schemas
const serviceImageSchema = z.object({
  primary: z.string().min(1, "Primary image URL is required"),
  banner: z.string().optional(),
  thumbnail: z.string().optional(),
  gallery: z.array(z.string()).default([]),
});

const serviceFeatureSchema = z.object({
  title: z.string().min(1, "Feature title is required"),
  description: z.string().min(1, "Feature description is required"),
  icon: z.string().default("brain"),
});

const serviceProcedureSchema = z.object({
  name: z.string().min(1, "Procedure name is required"),
  description: z.string().min(1, "Procedure description is required"),
  duration: z.string().min(1, "Procedure duration is required"),
  preparation: z.string().optional(),
});

const serviceStatsSchema = z.object({
  successRate: z.string().default("0"),
  patientsTreated: z.string().default("0"),
  yearsExperience: z.string().default("0"),
  satisfactionRate: z.string().default("0"),
  specialists: z.string().optional(),
});

const serviceMetaSchema = z.object({
  keywords: z.array(z.string()).default([]),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

const serviceFAQSchema = z.object({
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
});

const consultationInfoSchema = z.object({
  duration: z.string().min(1, "Consultation duration is required"),
  preparation: z.string().optional(),
  followUp: z.string().min(1, "Follow-up information is required"),
  emergencyContact: z.string().optional(),
});

// Main service schema
export const serviceFormSchema = z.object({
  title: z.string()
    .min(1, "Title is required")
    .max(100, "Title cannot exceed 100 characters"),
  
  slug: z.string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-friendly"),
  
  description: z.string()
    .min(1, "Description is required")
    .max(200, "Description cannot exceed 200 characters"),
  
  shortDescription: z.string()
    .min(1, "Short description is required")
    .max(150, "Short description cannot exceed 150 characters"),
  
  detailedDescription: z.string()
    .min(1, "Detailed description is required"),
  
  icon: z.string().min(1, "Icon is required"),
  
  images: serviceImageSchema,
  
  features: z.array(serviceFeatureSchema).default([]),
  
  conditionsTreated: z.array(z.string()).default([]),
  
  procedures: z.array(serviceProcedureSchema).default([]),
  
  doctors: z.array(z.string()).default([]),
  
  stats: serviceStatsSchema.default({
    successRate: "0",
    patientsTreated: "0",
    yearsExperience: "0",
    satisfactionRate: "0",
  }),
  
  meta: serviceMetaSchema.default({ keywords: [] }),
  
  faqs: z.array(serviceFAQSchema).default([]),
  
  consultationInfo: consultationInfoSchema,
  
  isActive: z.boolean().default(true),
  
  order: z.number().min(0, "Order cannot be negative").default(0),
  
  category: z.enum(["specialty", "department", "diagnostic", "treatment", "surgery"])
    .default("specialty"),
});

export type ServiceFormValues = z.infer<typeof serviceFormSchema>;