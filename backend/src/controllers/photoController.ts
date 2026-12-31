import type { Request, Response } from "express";
import { prisma } from "../prisma";
import { photoSchema } from "../validations/photoValidation";
import { deleteFile } from "../utils/deleteFile";

/**
 * GET /api/photos
 * Restituisce le foto pubbliche di tutti gli utenti.
 */
export async function getPhotos (req: Request, res: Response) {

    // se category non c'è, uso un testo vuoto
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";

    try {
        const photos = await prisma.photo.findMany({
            // visible lo decide il fotografo, hiddenByAdmin l'admin
            where: {
                visible: true, 
                hiddenByAdmin: false,
                // se category è vuoto, undefined dice a Prisma di ignorare la condizione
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
 * GET /api/photos/mine
 * Restituisce tutte le foto di un solo utente
 */
export async function getMyPhotos(req: Request, res: Response) {
    const userId = res.locals.user.id // legge l'id dell'utente salvato dal middleware

    // se category non c'è, uso un testo vuoto
    const category = typeof req.query.category === "string" ? req.query.category.trim() : "";

    try {
        const photos = await prisma.photo.findMany({
            where: { 
                userId,
                // se category è vuoto, undefined dice a Prisma di ignorare la condizione
                categories: category
                ? { some: { name: { equals: category, mode: "insensitive" } } }
                : undefined
            },
            include: {
                categories: true
            }
        });
        res.status(200).json(photos);
    } catch (error) {
        console.error("Errore nel recupero delle foto di questo utente.", error);
        res.status(500).json({ message: "Errore nel recupero delle foto di questo utente."})
    }
}

/**
 * GET /api/photos/mine/:id
 * Restituisce una foto di un solo utente
 */
export async function getMyPhoto(req: Request, res: Response) {
    const { id } = req.params; // legge l'id dall'indirizzo

    const userId = res.locals.user.id // trova la foto in base all'id dell'utente

    try {
        const photo = await prisma.photo.findFirst({
            where: { id: Number(id), userId },
            include: {
                categories: true
            }
        });
        
        // se non c'è la foto
        if(!photo) {
            return res.status(404).json({ message: "Foto non trovata."})
        }

        res.status(200).json(photo)
    } catch (error) {
      console.error("Errore nel recupero della foto di quest'utente.", error);
      res.status(500).json({ message: "Errore nel recupero della foto di quest'utente." })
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

    const { title, description, visible, categoryIds } = result.data // dati controllati
    const userId = res.locals.user.id; // prendo l'id dell'utente dal middleware

    if (!req.file) {
        return res.status(400).json({ message: "L'immagine è obbligatoria."})
    }
    const img = req.file.filename

    try {

        // conto quante di queste categorie appartengono all'utente
        const ownCategories = await prisma.category.count({
           where: { id: { in: categoryIds }, userId },
        });

        // se il numero non coincide, almeno una non è sua o non esiste
        if(ownCategories !== categoryIds.length) {
            return res.status(400).json({ message: "Una o più categorie non sono valide." });
        }

       // Creo la nuova foto
       const photo = await prisma.photo.create({
           data: { 
            title, 
            description, 
            img, 
            visible, 
            userId,
            categories: { connect: categoryIds.map((id) => ({ id }))}
         },
         include: { categories: true }
       });
       res.status(201).json(photo);

    } catch (error) {
      console.error("Errore durante la creazione della foto.", error);
      res.status(500).json({ message: "Errore durante la creazione della foto."})
    }
}

/**
 * PUT /api/photos/:id
 * Modifica una foto
 */
export async function updatePhoto(req: Request, res: Response) {
    const { id } = req.params; // legge l'id dall'indirizzo
    const result = photoSchema.safeParse(req.body); // controlla i dati ricevuti

    // se lo schema non è rispettato viene fuori l'errore di validazione
    if (!result.success) {
      return res.status(400).json({ message: result.error.issues[0].message });
    }

    const { title, description, visible, categoryIds } = result.data; // dati controllati
    const userId = res.locals.user.id; // prendo l'id dell'utente dal middleware

    try {
        // controllo se la foto è presente
        const existingPhoto = await prisma.photo.findFirst({
            where: { id: Number(id), userId}
        });

        if(!existingPhoto) {
            return res.status(404).json({ message: "Foto non trovata."})
        }

        // se c'è un file nuovo usa quello, altrimenti tieni il vecchio
        const img = req.file ? req.file.filename : existingPhoto.img;

        // conto quante di queste categorie appartengono all'utente
        const ownCategories = await prisma.category.count({
           where: { id: { in: categoryIds }, userId },
        });

        // se il numero non coincide, almeno una non è sua o non esiste
        if(ownCategories !== categoryIds.length) {
            return res.status(400).json({ message: "Una o più categorie non sono valide." });
        }

        // modifico la foto
        const photo = await prisma.photo.update({
            where: { id: Number(id), userId},
            data: { 
                title, 
                description, 
                img, 
                visible,
                categories: { set: categoryIds.map((categoryId) => ({ id: categoryId })) }
            },
            include: { categories: true }
        });

        // se è arrivata una nuova immagine, elimino quella vecchia
        if(req.file){
          await deleteFile(existingPhoto.img)
        }

        res.status(200).json({ message: "Foto modificata.", photo})
    } catch (error) {
      console.error("Errore durante la modifica della foto.", error);
      res.status(500).json({ message: "Errore durante la modifica della foto."})
    }
}

/**
 * DELETE /api/photos/:id
 * Cancella una foto
 */
export async function deletePhoto(req: Request, res: Response) {
    const { id } = req.params; // legge l'id dall'indirizzo
    const userId = res.locals.user.id; // prendo l'id dell'utente dal middleware

    try {
        // controllo se la foto è presente 
        const existingPhoto = await prisma.photo.findFirst({
            where: { id: Number(id), userId}
        });

        if(!existingPhoto) {
            return res.status(404).json({ message: "Foto non trovata."})
        }

        // cancello la foto
        const photo = await prisma.photo.delete({
            where: { id: Number(id), userId}
        });

        // e si cancella anche l'immagine
        await deleteFile(existingPhoto.img) 

        res.status(200).json({ message: "Foto cancellata.", photo});
    } catch (error) {
        console.error("Errore nella cancellazione della foto.", error);
        res.status(500).json({ message: "Errore nella cancellazione della foto."})
    }
}
