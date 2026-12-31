import { z } from 'zod';

export const photoSchema = z.object({
    title: z.string("Il titolo è obbligatorio").trim().min(2, "Il titolo deve avere almeno 2 caratteri"),
    description: z.string("La descrizione è obbligatoria").trim().min(10, "La descrizione deve avere almeno 10 caratteri"),
    visible: z.stringbool("Il campo visibile deve essere vero o falso").default(true),
    categoryIds: z.array(z.coerce.number("Categoria non valida")).default([])  
});

export const visibilitySchema = z.object({
    hiddenByAdmin: z.boolean("Il campo hiddenByAdmin deve essere vero o falso")
})