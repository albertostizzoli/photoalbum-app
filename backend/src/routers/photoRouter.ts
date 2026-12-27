import express from 'express'
const router = express.Router();

// Funzioni importate dal controller
import { index } from "../controllers/photoController";

// Rotte
router.get("/", index);

export default router