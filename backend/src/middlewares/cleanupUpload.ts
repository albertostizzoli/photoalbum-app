import type { Request, Response, NextFunction } from "express";
import { deleteFile } from "../utils/deleteFile";

export function cleanupUpload(req: Request, res: Response, next: NextFunction) {
  // "finish" scatta quando la risposta è stata inviata
  res.on("finish", async () => {
    // se c'è un file e la richiesta è fallita, elimino il file
    if (req.file && res.statusCode >= 400) {
      await deleteFile(req.file.filename);
    }
  });

  next();
}