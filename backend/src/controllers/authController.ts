import type { Request, Response } from "express";
import { prisma } from "../prisma";
import { loginSchema, registerSchema } from "../validations/authValidation";
import { createToken } from "../utils/createToken";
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
    res
      .status(500)
      .json({ message: "Errore durante la registrazione dell'utente." });
  }
}

/**
 * POST /api/auth/login
 * Effettua il login dell'utente
 */
export async function loginUser(req: Request, res: Response) {
  const result = loginSchema.safeParse(req.body); // controlla i dati validati

  // se lo schema non è rispettato viene fuori l'errore di validazione
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const { email, password } = result.data; // dati controllati

  try {
    // controllo se l'utente si è registrato
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ message: "Email o password non validi." });
    }

    // password confrontate
    const isValid = await bcrypt.compare(password, user.password);

    // se la password non corrisponde a quella già salvata
    if (!isValid) {
      return res.status(401).json({ message: "Email o password non validi." });
    }

    // creo l'oggetto delll'utente autenticato
    const userLogged = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = createToken(user.id, user.role);

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json(userLogged);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login non effettuato." });
  }
}

/**
 * POST /api/auth/logout
 * Effettua il logout dell'utente
 */
export function logoutUser(req: Request, res: Response) {
  res.clearCookie("token");
  res.status(200).json({ message: "Logout effettuato."})
}
