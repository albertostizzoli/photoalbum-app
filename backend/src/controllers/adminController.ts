import type { Request, Response } from 'express';
import { prisma } from '../prisma';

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