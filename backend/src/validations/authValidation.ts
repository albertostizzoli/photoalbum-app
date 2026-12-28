import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string("Il nome è obbligatorio")
    .trim()
    .min(2, "Il nome deve avere almeno 2 caratteri"),
  password: z
    .string("La password è obbligatoria")
    .min(8, "La password deve avere almeno 8 caratteri"),
  email: z
    .email("Inserisci un'email valida")
    .toLowerCase()
    .max(255, "L'email è troppo lunga"),
});

export const loginSchema = z.object({
  email: z.email("Inserisci un'email valida").toLowerCase(),
  password: z
    .string("La password è obbligatoria")
    .min(1, "La password è obbligatoria"),
});
