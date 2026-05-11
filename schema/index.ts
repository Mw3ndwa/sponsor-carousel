import z from "zod";

export const contactSchema = z.object({
  name: z.string().nonempty(),
  subject: z
    .string()
    .nonempty()
    .min(3, "Subject must be at least 3 characters long"),
  email: z.string().email(),
  phone: z
    .string()
    .nonempty()
    .min(10, "Phone number must be at least 10 characters long"),
  message: z
    .string()
    .nonempty()
    .min(5, "Message must be at least 5 characters long"),
});

export type contactFormdata = z.infer<typeof contactSchema>;

export const buyTicketSchema = z.object({
  guardianFullName: z.string().nonempty(),
  guardianPhoneNumber: z.string().nonempty(),
  guardianEmail: z.string().email(),
  numberOfTickets: z
    .number()
    .int()
    .positive()
    .max(5, "Maximum of 5 tickets allowed"),
  participants: z.array(
    z.object({
      participantFullName: z
        .string()
        .nonempty("Participant full name is required"),
      participantPhoneNumber: z.string().nullable(),
    })
  ),
});

export type buyTicketFormdata = z.infer<typeof buyTicketSchema>;

export const sponsorSchema = z.object({
  fullName: z.string().nonempty(),
  email: z.string().email(),
  phone: z.string().nonempty(),
  numberOfParticipants: z
    .number({ message: "Number of participants is required" })
    .int()
    .positive(),
  eventId: z.number().int().positive(),
});

export type sponsorFormdata = z.infer<typeof sponsorSchema>;
