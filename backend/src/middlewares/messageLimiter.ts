import { rateLimit } from "express-rate-limit";

// massimo 5 messaggi ogni 15 minuti dallo stesso indirizzo
export const messageLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { message: "Troppi messaggi inviati, riprova più tardi." },
});