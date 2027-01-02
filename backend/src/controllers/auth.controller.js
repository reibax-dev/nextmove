import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, getUserByEmail } from "../repositories/user.repository.js";

/**
 * Registra un usuario y guarda su contraseña como hash.
 *
 * @param {import("express").Request} req - Contiene username, email y password.
 * @param {import("express").Response} res - Envía el resultado del registro.
 * @returns {Promise<import("express").Response>} Respuesta HTTP con el resultado.
 */

export async function register(req, res) {
  const { username, email, password } = req.body ?? {};

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      error: "Nombre de usuario, email y contraseña son obligatorios.",
    });
  }

  const cleanUsername = username.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (cleanUsername.length < 3 || cleanUsername.length > 20) {
    return res.status(400).json({
      error: "El nombre de usuario debe tener entre 3 y 20 caracteres.",
    });
  }

  if (!/^\S+@\S+\.\S+$/.test(cleanEmail)) {
    return res.status(400).json({ error: "El email no es válido." });
  }

  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
    return res.status(400).json({
      error: "La contraseña debe tener al menos 8 caracteres y un máximo de 72 bytes.",
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await createUser({
      username: cleanUsername,
      email: cleanEmail,
      password: passwordHash,
    });

    return res.status(201).json({
      message: "Usuario registrado correctamente.",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "El nombre de usuario o el email ya están registrados.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        error: "Los datos del usuario no son válidos.",
      });
    }

    return res.status(500).json({
      error: "No se ha podido registrar el usuario.",
    });
  }
}

/**
 * Comprueba el email y la contraseña y genera un token de acceso.
 *
 * @param {import("express").Request} req - Contiene email y password.
 * @param {import("express").Response} res - Envía el resultado del login.
 * @returns {Promise<import("express").Response>} Respuesta HTTP.
 */
export async function login(req, res) {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      error: "El email y la contraseña son obligatorios.",
    });
  }

  try {
    const cleanEmail = email.trim().toLowerCase();
    const user = await getUserByEmail(cleanEmail);

    const passwordMatches = user
      ? await bcrypt.compare(password, user.password)
      : false;

    if (!user || !passwordMatches) {
      return res.status(401).json({
        error: "Email o contraseña incorrectos.",
      });
    }

    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "1h", algorithm: "HS256" },
    );

    return res.status(200).json({
      message: "Inicio de sesión correcto.",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      error: "No se ha podido iniciar sesión.",
    });
  }
}
