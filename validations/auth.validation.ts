import { z } from "zod";

export const contactSchema = z.object({
    fullName: z.string().trim().min(3, "Enter a valid name"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z.string().regex(/^[0-9]{10}$/, "Invalid phone number"),
    message: z.string().trim().min(10, "Message is too short"),
    consent: z.literal(["on", true], {
        error: "You must accept the terms and conditions",
    }).transform(() => true),
});

type ContactFormData = z.infer<typeof contactSchema>;