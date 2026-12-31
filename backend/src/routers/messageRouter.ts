import express from "express";
const router = express.Router();

// Funzioni importate dal controller dei messaggi
import { sendMessage } from "../controllers/messageController";

// Middleware
import { messageLimiter } from "../middlewares/messageLimiter";

// Rotte
router.post("/", messageLimiter, sendMessage); // Invio messaggi

export default router