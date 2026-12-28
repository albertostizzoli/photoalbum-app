import jwt from "jsonwebtoken";

// crea il token per poter fare login
export function createToken(id: number, role: string) {
  return jwt.sign({ id, role }, process.env.JWT_SECRET as string, { expiresIn: "1d" });
}