import { z } from "zod";
export const contactSchema = z.object({
    name: z.string().min(1, "Name is required").trim(),
    email: z.string().email("Invalid email address"),
    subject: z.string().min(1, "Subject is required").trim(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});