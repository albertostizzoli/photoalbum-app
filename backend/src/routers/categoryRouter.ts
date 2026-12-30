import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle categorie
import { createCategory, deleteCategory, getCategories, updateCategory } from "../controllers/categoryController";

// Middleware
import { requireAuth } from '../middlewares/requireAuth';

// Rotte
// Basta "/" perché il prefisso /api/categories è già in index.ts
// GET e POST hanno lo stesso indirizzo perché Express guarda anche il metodo
router.get("/", getCategories) // elenco categorie
router.post("/", requireAuth, createCategory) // creazione categoria
router.put("/:id", requireAuth, updateCategory) // modifica categoria
router.delete("/:id", requireAuth, deleteCategory) // cancellazione categoria

export default router;
