import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle categorie
import { createCategory, deleteCategory, getCategories, updateCategory } from "../controllers/categoryController";

// Rotte
// // Basta "/" perché il prefisso /api/categories è già in index.ts
// Le rotte hanno lo stesso indirizzo perché Express guarda anche il metodo
router.get("/", getCategories) // elenco categorie
router.post("/", createCategory) // creazione categoria
router.put("/:id", updateCategory) // modifica categoria
router.delete("/:id", deleteCategory) // cancellazione categoria

export default router;
