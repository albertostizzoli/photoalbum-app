import type { Request, Response , NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    // leggo il token
    const token = req.cookies.token;

    // se il token non c'è, rispondo 401
    if(!token){
        return res.status(401).json({ message: "Token non presente nella richiesta"})
    }

    try {
        // controllo il token con jwt.verify
        const secret = process.env.JWT_SECRET as string;
        const payload = jwt.verify(token, secret);

        res.locals.user = payload;

        next();
    } catch (error){
        console.error(error);
        res.status(401).json({ message: "Token non valido o scaduto" });
    }
}