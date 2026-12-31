import { z } from 'zod';

export const messageSchema = z.object({
    email: z
    .email("Inserisci un'email valida")
    .toLowerCase()
    .max(255, "L'email è troppo lunga"),
    message: 
    z.string("Il messaggio è obbligatorio")
    .trim()
    .min(10, "Non puoi inserire meno di 10 caratteri")
    .max(1000, "Non puoi inserire più di 1000 caratteri")
})