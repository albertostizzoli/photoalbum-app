import express from 'express';
const router = express.Router();

// Funzioni importate dal controller dell'autenticazione
import { loginUser, logoutUser, registerUser } from '../controllers/authController'; 

// Rotte
// Qui l'azione nell'indirizzo va bene, perché sotto /api/auth 
// ci saranno più POST diverse: registrazione, login e logout.
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

export default router;