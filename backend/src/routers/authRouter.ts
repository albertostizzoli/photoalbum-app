import express from 'express';
const router = express.Router();

// Funzioni importate dal controller dell'autenticazione
import { 
    loginUser, 
    logoutUser, 
    registerUser 
} from '../controllers/authController'; 

// Rotte
// Qui l'azione nell'indirizzo va bene, perché sotto /api/auth 
// ci saranno più POST diverse: registrazione, login e logout.
router.post('/register', registerUser); // Registrazione utente
router.post('/login', loginUser); // Login utente
router.post('/logout', logoutUser); // Logout utente

export default router;