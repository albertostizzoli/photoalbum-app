import type { Request, Response } from "express";
import { prisma } from "../prisma";

/**
 * GET /api/categories
 * Restituisce tutte le categorie
 */
export async function index (req: Request, res: Response) {
    try {
        const categories = await prisma.category.findMany();
        res.status(200).json(categories);
    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Errore nel recupero delle categorie"})
    }
}

/**
 * POST /api/categories
 * Crea una nuova categoria
 */
export async function store (req: Request, res: Response) {
    const { name } = req.body;

    try {
        // controllo se la categoria è presente
        const existingCategory = await prisma.category.findUnique({
            where: { name },
        });

        if (existingCategory) {
            // Il return ferma la funzione: senza, creeremmo comunque il doppione
            return res.status(400).json({ message: "Categoria già esistente"});
        }

        // Creo la nuova categoria
        const category = await prisma.category.create({
            data: { name },
        });
        res.status(201).json(category);
    } catch(error) {
        console.error(error);
        res.status(500).json({ message: "Errore durante la creazione della categoria"});
    }
}
