import { z } from "zod";

export const appointmentSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  date: z.string().min(1, "Choose a preferred date."),
  time: z.string().min(1, "Choose a preferred time."),
  service: z.string().min(1, "Select a service."),
  message: z.string().optional(),
});

export type AppointmentValues = z.infer<typeof appointmentSchema>;
