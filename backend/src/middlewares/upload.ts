import multer from "multer";
import { randomUUID } from "crypto";

// formati accettati, con la loro estensione
const extensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

// dove salvare il file e con quale nome
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, callback) => {
    callback(null, randomUUID() + extensions[file.mimetype]);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // massimo 5 MB
  fileFilter: (req, file, callback) => {
    // true accetta il file, false lo scarta
    callback(null, file.mimetype in extensions);
  },
});