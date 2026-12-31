import type { Request, Response, NextFunction } from "express";
import multer from "multer";

// Express lo riconosce come gestore degli errori perché ha 4 parametri
export function errorHandler(error: unknown, req: Request, res: Response, next: NextFunction) {
  console.error(error);

  // errore di multer: file troppo grande
  if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ message: "L'immagine non può superare i 5 MB." });
  }

  // qualsiasi altro errore
  res.status(500).json({ message: "Errore interno del server." });
}