import type { Request, Response } from "express";
import { prisma } from "../prisma";
import { categorySchema } from "../validations/categoryValidation";

/**
 * GET /api/categories
 * Restituisce tutte le categorie dell'utente
 */
export async function getCategories(req: Request, res: Response) {
  const userId = res.locals.user.id; // id dell'utente, salvato da requireAuth
  try {
    const categories = await prisma.category.findMany({
      where: { userId }
    });
    res.status(200).json(categories);
  } catch (error) {
    console.error("Errore nel recupero delle categorie", error);
    res.status(500).json({ message: "Errore nel recupero delle categorie" });
  }
}

/**
 * POST /api/categories
 * Crea una nuova categoria
 */
export async function createCategory(req: Request, res: Response) {
  const result = categorySchema.safeParse(req.body); // controlla i dati ricevuti
  const userId = res.locals.user.id; // id dell'utente, salvato da requireAuth

  // se lo schema non è rispettato viene fuori l'errore di validazione
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const { name } = result.data; // dati controllati

  try {
    // controllo se la categoria è presente
    const existingCategory = await prisma.category.findFirst({
      where: { name, userId },
    });

    if (existingCategory) {
      // Il return ferma la funzione: senza, creeremmo comunque il doppione
      return res.status(400).json({ message: "Categoria già esistente" });
    }

    // Creo la nuova categoria
    const category = await prisma.category.create({
      data: { name, userId },
    });
    
    res.status(201).json(category);
  } catch (error) {
    console.error("Errore durante la creazione della categoria", error);
    res
      .status(500)
      .json({ message: "Errore durante la creazione della categoria" });
  }
}

/**
 * PUT /api/categories/:id
 * Modifica una categoria
 */
export async function updateCategory(req: Request, res: Response) {
  const { id } = req.params; // legge l'id dall'indirizzo
  const userId = res.locals.user.id; // id dell'utente, salvato da requireAuth
  const result = categorySchema.safeParse(req.body); // controlla i dati ricevuti

  // se lo schema non è rispettato viene fuori l'errore di validazione
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const { name } = result.data; // dati controllati

  try {
    // controllo se la categoria è presente
    const existingCategory = await prisma.category.findFirst({
      where: { id: Number(id), userId },
    });

    if (!existingCategory) {
      return res.status(404).json({ message: "La categoria non esiste" });
    }

    // cerco se il nuovo nome è già usato
    const sameName = await prisma.category.findFirst({
       where: { name, userId },
    });

    if (sameName && sameName.id !== Number(id)) {
        return res.status(400).json({ message: "Il nome è già usato in un'altra categoria."})
    }

    // modifico la categoria
    const category = await prisma.category.update({
      where: { id: Number(id), userId },
      data: { name },
    });

    res.status(200).json({ message: "Categoria modificata.", category });
  } catch (error) {
    console.error("Errore durante la modifica della categoria:", error);
    res
      .status(500)
      .json({ message: "Errore durante la modifica della categoria." });
  }
}

/**
 * DELETE /api/categories/:id
 * Cancella una categoria
 */
export async function deleteCategory(req: Request, res: Response) {
  const { id } = req.params; // legge l'id dall'indirizzo
  const userId = res.locals.user.id; // id dell'utente, salvato da requireAuth

  try {
    // controllo se la categoria è presente
    const existingCategory = await prisma.category.findFirst({
      where: { id: Number(id), userId },
    });

    if (!existingCategory) {
      return res.status(404).json({ message: "La categoria non esiste" });
    }

    // cancello la categoria
    const category = await prisma.category.delete({
      where: { id: Number(id), userId },
    });

    res.status(200).json({ message: "Categoria eliminata.", category });
  } catch (error) {
    console.error("Errore durante l'eliminazione della categoria:", error);
    res
      .status(500)
      .json({ message: "Errore durante l'eliminazione della categoria." });
  }
}
