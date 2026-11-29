import { z } from "zod";

export const requestTypes = ["Une formation", "Mon entreprise", "Une question"] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom complet.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s().-]{6,30}$/, "Indiquez un numéro de téléphone valide."),
  email: z.string().trim().email("Indiquez une adresse e-mail valide.").max(254),
  request_type: z.enum(requestTypes),
  consent: z.literal(true, { error: "Votre accord est nécessaire pour traiter votre demande." }),
  availability: z.string().trim().max(200).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères.")
    .max(3000),
  website: z.string().max(0, "La demande ne peut pas être envoyée.").default(""),
  token: z.string().min(1),
  answer: z
    .string()
    .trim()
    .regex(/^\d{1,2}$/, "Répondez à la question de vérification."),
});
