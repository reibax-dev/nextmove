import { Types } from "mongoose";
import {
    getProjects,
    getProjectById,
    getProjectsByManager,
    createProject,
    saveProject,
    deleteProject
} from "../repositories/project.repository.js";
//import { isOwnerOrAdmin } from "../utils/permissions.js";
import { HttpError } from "../utils/HttpError.js";

// Los campos que el usuario puede escribir.
const EDITABLE_FIELDS = ["name", "client", "description"];

/**
 * Lista los proyectos. GET /api/projects
 *
 * @param {Object} req - query
 * @param {Object} res - 200 con la lista de proyectos, 
 */
const getAll = async (req, res) => {
    const projects = await getProjects();
    res.json({ data: projects });
};

/**
 * Lista los proyectos. GET /api/projects
 *
 * @param {Object} req - query
 * @param {Object} res - 200 con la lista de proyectos, 
 * @throws {HttpError} 404 si el manager no existe
 */
const getByManager = async (req, res) => {
    const projects = await getProjectsByManager(req.params.id);
    if (!projects) {
        throw new HttpError(404, "No hay proyectos para este manager");
    }
    res.json({ data: projects });
};

/**
 * Devuelve un proyecto con sus productos químico e instrumentos. GET /api/projects/:id
 *
 * @param {Object} req - params.id: el _id del proyecto
 * @param {Object} res - 200 con el proyecto
 * @throws {HttpError} 404 si el proyecto no existe
 */
const getById = async (req, res) => {
    const project = await getProjectById(req.params.id);
    if (!project) {
        throw new HttpError(404, "Ese proyecto no existe");
    }
    res.json({ data: project });
};

/**
 * Registra un proyecto nuevo. POST /api/projects
 *
 * Solo usa los campos permitidos del body.
 *
 * @param {Object} req - body: name, description, client y otros
 * @param {Object} res - 201 con el proyecto creado
 */
const create = async (req, res) => {

    const { title, description, instructions } = req.body;
    const project = await createProject({
        name,
        client,
        description,
        manager: new Types.ObjectId(req.user._id),
        tasks: []
    });

    res.status(201).json({ data: project });
};

/**
 * Edita un proyecto: solo los usuarios. PATCH /api/projects/:id
 *
 *
 * @param {Object} req - params.id y, en el body, los campos a cambiar
 * @param {Object} res - 200 con el proyecto actualizado
 * @throws {HttpError} 404 si el proyecto no existe
 * @throws {HttpError} 403 si el usuario no es el manager ni admin
 */
const update = async (req, res) => {
    const project = await getProjectById(req.params.id);
    if (!project) {
        throw new HttpError(404, "Ese proyecto no existe");
    }

 /*    if (!isOwnerOrAdmin(req.user, project.author_id)) {
        throw new HttpError(403, "Solo el manager o un admin pueden editar este bug");
    } */

    // Solo cambiamos los campos permitidos que hayan llegado en el body
    for (const field of EDITABLE_FIELDS) {
        if (req.body[field] !== undefined) {
            project.set(field, req.body[field]);
        }
    }

    const updatedProject = await saveProject(project); // save() ejecuta las validaciones del esquema
    res.json({ data: updatedProject });
};

/**
 * Borra un bug y sus soluciones: solo el manager o un admin. DELETE /api/projects/:id
 *
 * @param {Object} req - params.id: el _id del proyecto
 * @param {Object} res - 200 con un mensaje de confirmación
 * @throws {HttpError} 404 si el proyecto no existe
 */
const remove = async (req, res) => {
    const project = await getProjectById(req.params.id);
    if (!project) {
        throw new HttpError(404, "Ese proyecto no existe");
    }
/*     if (!isOwnerOrAdmin(req.user, project.author_id)) {
        throw new HttpError(403, "Solo el manager o un admin pueden borrar este bug");
    } */

    await deleteProject(project);
    res.json({ message: "proyecto eliminado." });
};

export default { getAll, getByManager, getById, create, update, remove };