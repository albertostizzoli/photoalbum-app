import type { Request, Response } from "express";
import { prisma } from "../prisma";

/**
 * GET /api/photos
 * Restituisce le foto pubbliche di tutti gli utenti.
 */
export async function getPhotos (req: Request, res: Response) {
    try {
        const photos = await prisma.photo.findMany({
            // visible lo decide il fotografo, hiddenByAdmin il superadmin
            where: {
                visible: true, 
                hiddenByAdmin: false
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
        console.error(error); // mostra i dettagli dell'errore nel terminale
        res.status(500).json({ message: "Errore nel recupero delle foto"}) // mostra questo un messaggio all'utente.
    }
}
