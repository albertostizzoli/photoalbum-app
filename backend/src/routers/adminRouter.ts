import express from 'express';
const router = express.Router();

// Funzioni importate dal controller dell'admin
import { getAllPhotos } from '../controllers/adminController';

// Middleware
import { requireAdmin } from '../middlewares/requireAdmin';
import { requireAuth } from '../middlewares/requireAuth';

// Rotte
router.get("/photos", requireAuth, requireAdmin, getAllPhotos) // Foto di tutti gli utenti

export default router