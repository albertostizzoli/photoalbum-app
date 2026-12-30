import type { Request, Response } from "express";
import { prisma } from "../prisma";
import { photoSchema } from "../validations/photoValidation";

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

/**
 * POST /api/photos
 * Crea una nuova foto
 */
export async function createPhoto(req: Request, res: Response) {
    const result = photoSchema.safeParse(req.body); // controlla i dati ricevuti

    // se lo schema non è rispettato viene fuori l'errore di validazione
    if (!result.success) {
       return res.status(400).json({ message: result.error.issues[0].message });
    } 

    const { title, description, img, visible } = result.data // dati controllati
    const userId = res.locals.user.id; // prendo l'id dell'utente dal middleware

    try {

       // Creo la nuova foto
       const photo = await prisma.photo.create({
           data: { title, description, img, visible, userId },
       });
       res.status(201).json(photo);

    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Impossibile creare la foto."})
    }
}
