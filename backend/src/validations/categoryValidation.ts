import { z } from 'zod';

export const categorySchema = z.object({
    name: 
    z.string("Il nome è obbligatorio")
    .trim()
    .min(2, "Il nome deve avere almeno due caratteri")
})

