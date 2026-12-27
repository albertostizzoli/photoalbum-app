import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle foto
import { index } from "../controllers/photoController";

// Rotte
router.get("/", index); // Elenco foto

export default router