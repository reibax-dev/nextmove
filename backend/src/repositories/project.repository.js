import { ProjectModel } from "../models/project.model.js";

/**
 * Lista los proyectos.
 *
 * @returns {Promise<Object[]>} La lista de proyectos (vacía si no hay ninguno)
 */
const getProjects = async () => {
  //Para la muestra de todos los proyectos, sólo se devuelven nombre, descripción y los id de proyecto y manager.
  return ProjectModel.find({},{name : 1, description:1, manager:1, client: 1});
  //return ProjectModel.find();
};

/**
 * Lista los proyectos.
 *
 * @param {string} id - El _id del manager
 * @returns {Promise<Object[]>} La lista de proyectos (vacía si no hay ninguno)
 */
const getProjectsByManager = async (id) => {
  //Para la muestra de todos los proyectos, sólo se devuelven nombre,descripción y los id de proyecto y manager.
  return ProjectModel.find({manager: id}, 'name description client');
  //return ProjectModel.find({manager: id});
};


/**
 * Busca un proyecto
 
 *
 * @param {string} id - El _id del proyecto
 * @returns {Promise<Object|null>} El proyecto, o null si no existe
 */
const getProjectById = async (id) => {
  return ProjectModel.findById(id);
};

/**
 * Crea un proyecto.
 *
 * @param {Object} data - Los datos del proyecto, con el manager ya puesto
 * @returns {Promise<Object>} El proyecto creado, con el nombre del manager
 */
const createProject = async (data) => {
  const project = await ProjectModel.create(data);
  return project.populate();
};

/**
 * Guarda los cambios de un proyecto. save() ejecuta las validaciones del esquema.
 *
 * @param {Object} project - El proyecto (documento de Mongoose) modificado en memoria
 * @returns {Promise<Object>} El proyecto guardado.
 */
const saveProject = async (project) => {
  await project.save();
  return project.populate();
};

/**
 * Borra un proyecto (y con él sus tareas y notas, que van dentro).
 *
 * @param {Object} project - El proyecto (documento de Mongoose) a borrar
 * @returns {Promise<void>}
 */
const deleteProject = async (project) => {
  await project.deleteOne();
};

export { getProjects, getProjectsByManager, getProjectById, createProject, saveProject, deleteProject };