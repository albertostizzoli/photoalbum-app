import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle foto
import { getPhotos } from "../controllers/photoController";

// Rotte
router.get("/", getPhotos); // Elenco foto

export default router