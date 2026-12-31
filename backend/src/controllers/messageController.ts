import type { Request, Response } from 'express';
import { prisma } from '../prisma';
import { messageSchema } from '../validations/messageValidation';

/**
 * POST /api/messages
 * Invia un nuovo messaggio
 */
export async function sendMessage(req: Request, res: Response) {
    const result = messageSchema.safeParse(req.body); // controlla i dati ricevuti

    // se lo schema non è rispettato viene fuori l'errore di validazione
    if (!result.success) {
       return res.status(400).json({ message: result.error.issues[0].message });
    }

    const { email, message } = result.data; // dati controllati

    try {
        // invio il messaggio
        await prisma.message.create({
            data: { email, message }
        });

        res.status(201).json({ message: "Messaggio inviato."})
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Errore nell'invio del messaggio."})
    }
}