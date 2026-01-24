import { z } from "zod";

const loginSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .refine(
      (email) => {
        const professionalDomains = [
          ".com",
          ".edu",
          ".org",
          ".gov",
          ".net",
        ];
        const domain = email.split("@")[1]?.toLowerCase() || "";
        return professionalDomains.some((d) => domain.endsWith(d));
      },
      {
        message: "Please use your professional email address",
      },
    ),

  password: z.string().min(1, "Password is required"),

  rememberMe: z.boolean().optional(),
  mfaCode: z
    .string()
    .length(6, "MFA code must be 6 digits")
    .regex(/^\d+$/, "MFA code must contain only numbers")
    .optional(),
});

export default loginSchema;

export type LoginFormData = z.infer<typeof loginSchema>;
