import { TokenModel } from "../models/token.model.js";

/**
 * Busca un token
 
 *
 * @param {string} id - El _id del token
 * @returns {Promise<Object|null>} El token, o null si no existe
 */
const getTokenById = async (id) => {
  return TokenModel.findById(id);
};

/**
 * Lista los tokens.
 *
 * @param {string} id - El _id del usuario
 * @returns {Promise<Object[]>} La lista de tokens (vacía si no hay ninguno)
 */
const getTokensByUser = async (id) => {
  //Para la muestra de todos los tokens.
  return TokenModel.find({user: id});
};

/**
 * Crea un token.
 *
 * @param {Object} data - Los datos del token
 * @returns {Promise<Object>} El token creado
 */
const createToken = async (data) => {
  const token = await TokenModel.create(data);
  return token.populate();
};


/**
 * Borra un token.
 *
 * @param {Object} token - El token
 * @returns {Promise<void>}
 */
const deleteToken = async (token) => {
  await token.deleteOne();
};

export {getTokenById, getTokensByUser, createToken, deleteToken};