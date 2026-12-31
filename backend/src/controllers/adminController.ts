import type { Request, Response } from 'express';
import { prisma } from '../prisma';
import { visibilitySchema } from '../validations/photoValidation';

/**
 * GET /api/photos
 * Restituisce tutte le foto, comprese quelle nascoste.
 */
export async function getAllPhotos (req: Request, res: Response) {

    // se category non c'è, uso un testo vuoto
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";

    try {
        const photos = await prisma.photo.findMany({
            // nessun limite su visibilità e proprietario: l'admin vede tutte le foto
            where: {
                categories: category
                ? { some: { name: { equals: category, mode: "insensitive" } } }
                : undefined
            },
            // aggiunge a ogni foto le sue categorie e l'autore
            include: {
                categories: true,
                user: {
                    // sceglie quali campi prendere. Senza, usciranno anche email e hash della password.
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
        });
        res.status(200).json(photos);
    } catch (error) {
        console.error("Errore nel recupero delle foto", error); // mostra i dettagli dell'errore nel terminale
        res.status(500).json({ message: "Errore nel recupero delle foto"}) // mostra questo un messaggio all'utente.
    }
}

/**
 * PATCH /api/admin/photos/:id/visibility
 * Modifica la visibilità di una foto
 */
export async function updatePhotoVisibility(req: Request, res: Response) {
    const { id } = req.params; // legge l'id dall'indirizzo

    const result = visibilitySchema.safeParse(req.body); // controlla i dati ricevuti

    // se lo schema non è rispettato viene fuori l'errore di validazione
    if (!result.success) {
       return res.status(400).json({ message: result.error.issues[0].message });
    } 

    const { hiddenByAdmin } = result.data // dati controllati

    try {
       // controllo se la foto è presente
        const existingPhoto = await prisma.photo.findFirst({
            where: { id: Number(id) }
        });

        if(!existingPhoto) {
            return res.status(404).json({ message: "Foto non trovata."})
        }

        // modifico la visibilità
        const photo = await prisma.photo.update({
            where: { id: Number(id)},
            data: { hiddenByAdmin },
            include: { categories: true }
        });

        res.status(200).json({ message: "Visibilità modificata.", photo})
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Errore nella modifica della visibilità."})

    }
}