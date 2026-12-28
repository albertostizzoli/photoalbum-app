import type { Request, Response } from "express";
import { prisma } from "../prisma";
import { registerSchema } from "../validations/authValidation";
import bcrypt from "bcrypt";

/**
 * POST /api/auth/register
 * Aggiunge un nuovo utente
 */
export async function registerUser(req: Request, res: Response) {
  const result = registerSchema.safeParse(req.body); // controlla i dati validati

  // se lo schema non è rispettato viene fuori l'errore di validazione
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const { name, email, password } = result.data; // dati controllati

  try {
    // controllo se l'utente esiste già
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Questa email è già stata usata." });
    }

    // hash della password
    const hash = await bcrypt.hash(password, 10);

    // Creo il nuovo utente
    const user = await prisma.user.create({
      data: { name, email, password: hash },
      select: {
            id: true,
            name: true,
            email: true,
          },
    });
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Errore durante la registrazione dell'utente."});
  }
}
