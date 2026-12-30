import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle foto
import { getPhotos, getMyPhoto, getMyPhotos, createPhoto } from "../controllers/photoController";

// Middleware
import { requireAuth } from '../middlewares/requireAuth';

// Rotte
router.get("/", getPhotos); // Elenco foto
router.get("/mine", requireAuth, getMyPhotos); // Elenco foto di un solo utente
router.get("/mine/:id", requireAuth, getMyPhoto); // Foto di un solo utente
router.post("/", requireAuth, createPhoto); // Creazione foto

export default router