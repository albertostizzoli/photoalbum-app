import type { Request, Response } from "express";
import { prisma } from "../prisma";

// Questa funzione ottiene tutte le foto di tutti gli utenti
export async function index (req: Request, res: Response) {
    try {
        const photos = await prisma.photo.findMany({
            where: {
                visible: true,
                hiddenByAdmin: false
            },
            include: {
                categories: true,
                user: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            },
        });
        res.status(200).json(photos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Errore nel recupero delle foto"})
    }
}
