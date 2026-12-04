import { z } from "zod";

// Limits mirror the CHECK constraints on public.contact_messages.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email.")
    .max(255, "Email must be under 255 characters.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject.")
    .max(150, "Subject must be under 150 characters."),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message must be under 2000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
