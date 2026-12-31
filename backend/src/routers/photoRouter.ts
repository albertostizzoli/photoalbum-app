import express from 'express'
const router = express.Router();

// Funzioni importate dal controller delle foto
import { 
    createPhoto, 
    deletePhoto, 
    getMyPhoto, 
    getMyPhotos, 
    getPhotos, 
    updatePhoto 
} from "../controllers/photoController";

// Middleware
import { requireAuth } from '../middlewares/requireAuth';
import { validateId } from '../middlewares/validateId';
import { upload } from '../middlewares/upload';
import { cleanupUpload } from '../middlewares/cleanupUpload';

// Rotte
router.get("/", getPhotos); // Elenco foto
router.get("/mine", requireAuth, getMyPhotos); // Elenco foto di un solo utente
router.get("/mine/:id", requireAuth, validateId, getMyPhoto); // Foto di un solo utente
router.post("/", requireAuth, upload.single("img"), cleanupUpload, createPhoto); // Creazione foto
router.put("/:id", requireAuth, validateId, upload.single("img"), cleanupUpload, updatePhoto); // Modifica foto
router.delete("/:id", requireAuth, validateId, deletePhoto); // Cancellazione foto

export default router