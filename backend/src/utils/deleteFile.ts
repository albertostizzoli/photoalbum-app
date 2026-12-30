import { unlink } from "fs/promises";
import path from "path";

// elimina un'immagine dalla cartella uploads
export async function deleteFile(filename: string) {
  try {
    await unlink(path.join("uploads", filename));
  } catch (error) {
    // se il file non c'è, l'app può continuare
    console.error("File non eliminato:", filename, error);
  }
}