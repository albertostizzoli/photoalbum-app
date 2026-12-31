import express from 'express';
const router = express.Router();

// Funzioni importate dal controller dell'admin
import { getAllPhotos, updatePhotoVisibility } from '../controllers/adminController';

// Middleware
import { requireAdmin } from '../middlewares/requireAdmin';
import { requireAuth } from '../middlewares/requireAuth';
import { validateId } from '../middlewares/validateId';

// Rotte
router.get("/photos", requireAuth, requireAdmin, getAllPhotos) // Foto di tutti gli utenti
router.patch("/photos/:id/visibility", requireAuth, requireAdmin, validateId, updatePhotoVisibility) // Visibilità di una foto

export default router