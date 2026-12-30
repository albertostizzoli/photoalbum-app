import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle foto
import { getPhotos, createPhoto } from "../controllers/photoController";

// Middleware
import { requireAuth } from '../middlewares/requireAuth';

// Rotte
router.get("/", getPhotos); // Elenco foto
router.post("/", requireAuth, createPhoto); // Creazione foto

export default router