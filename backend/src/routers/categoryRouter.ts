import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle categorie
import { index, store } from "../controllers/categoryController";

// Rotte
// // Basta "/" perché il prefisso /api/categories è già in index.ts
// Le due rotte hanno lo stesso indirizzo perché Express guarda anche il metodo
router.get("/", index) // elenco categorie
router.post("/", store) // creazione categoria

export default router;
