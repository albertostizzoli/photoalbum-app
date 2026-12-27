import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle categorie
import { index, destroy, store } from "../controllers/categoryController";

// Rotte
// // Basta "/" perché il prefisso /api/categories è già in index.ts
// Le rotte hanno lo stesso indirizzo perché Express guarda anche il metodo
router.get("/", index) // elenco categorie
router.post("/", store) // creazione categoria
router.delete("/:id", destroy) // cancellazione categoria

export default router;
