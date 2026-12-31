import type { Request, Response, NextFunction } from 'express'

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
    // leggo il ruolo dell'utente
    const role = res.locals.user.role

    // se non è ADMIN rispondo 403
    if (role !== "ADMIN") {
        return res.status(403).json({ message: "Non hai i permessi per svolgere queste funzioni."})
    }

    // altrimenti passo la richiesta
    next();
}