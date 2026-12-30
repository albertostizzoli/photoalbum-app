import type { Request, Response, NextFunction } from "express";

export function validateId (req: Request, res: Response, next: NextFunction) {
    // converto req.params.id in un numero
    const id = Number(req.params.id); 

    // se non è un numero rispondo 400
    if(!Number.isInteger(id)) {
        return res.status(400).json({ message: "L'ID deve essere un numero valido" });
    }

    // altrimenti passo la richiesta
    next();
}