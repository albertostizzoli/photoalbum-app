import { z } from 'zod';

export const photoSchema = z.object({
    title: z.string("Il titolo è obbligatorio").trim().min(2, "Il titolo deve avere almeno 2 caratteri"),
    description: z.string("La descrizione è obbligatoria").trim().min(10, "La descrizione deve avere almeno 10 caratteri"),
    img: z.string("L'immagine è obbligatoria").min(1, "L'immagine è obbligatoria"),
    visible: z.boolean("Il campo visibile deve essere vero o falso").default(true),
    categoryIds: z.array(z.number("Categoria non valida")).default([])  
});