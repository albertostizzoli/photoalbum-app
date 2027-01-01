import { useEffect, useState } from "react";
import type { Photo } from "../types/types";
import { getPhotos } from "../api/photos";

function HomePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPhotos() {
      try {
        const data = await getPhotos();
        setPhotos(data);
      } catch (error) {
        console.error(error);
        setError("Impossibile caricare le foto.");
      }
    }

    loadPhotos();
  }, []); // [] = solo all'apertura della pagina

  return (
    <div>
      <h1>Foto</h1>
      {error && <p>{error}</p>}

      {photos.map((photo) => (
        <p key={photo.id}>{photo.title}</p>
      ))}
    </div>
  );
}

export default HomePage;
