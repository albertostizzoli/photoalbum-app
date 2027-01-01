import axios from 'axios';
import type { Photo } from '../types/types'

// Recupera le foto pubbliche di tutti gli utenti
export async function getPhotos() {
    const response = await axios.get<Photo[]>("/api/photos");
    return response.data
}