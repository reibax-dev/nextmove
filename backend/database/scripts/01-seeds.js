import mongoose from "mongoose";
import { ProjectModel } from "../../src/models/project.model.js";
import { TokenModel } from "../../src/models/token.model.js";
import { UserModel } from "../../src/models/user.model.js";

const seedUsers = [
	{
		_id: new mongoose.Types.ObjectId("665000000000000000000001"),
		username: "ana_garcia",
		email: "ana.garcia@example.com",
		password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
		confirmed: true,
	},
	{
		_id: new mongoose.Types.ObjectId("665000000000000000000002"),
		username: "marco_ruiz",
		email: "marco.ruiz@example.com",
		password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
		confirmed: true,
	},
	{
		_id: new mongoose.Types.ObjectId("665000000000000000000003"),
		username: "lucia_vega",
		email: "lucia.vega@example.com",
		password: "$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy",
		confirmed: false,
	},
];

const [ana, marco, lucia] = seedUsers;
const seedProjects = [
	{
		_id: new mongoose.Types.ObjectId("665100000000000000000001"),
		name: "Web corporativa",
		client: "Acme Studio",
		description: "Rediseño de la web corporativa y puesta en marcha del nuevo sistema de contenidos.",
		manager: ana._id,
		team: [marco._id, lucia._id],
		tasks: [
			{
				_id: new mongoose.Types.ObjectId("665200000000000000000001"),
				name: "Definir estructura del sitio",
				description: "Acordar las secciones, navegación y contenido principal con el cliente.",
				project_id: new mongoose.Types.ObjectId("665100000000000000000001"),
				status: "completed",
				completedBy: [marco._id],
				notes: [
					{
						content: "Estructura aprobada en la reunión de inicio.",
						createdBy: ana._id,
						task: new mongoose.Types.ObjectId("665200000000000000000001"),
					},
				],
			},
			{
				_id: new mongoose.Types.ObjectId("665200000000000000000002"),
				name: "Preparar diseño visual",
				description: "Crear las propuestas de escritorio y móvil para la página de inicio.",
				project_id: new mongoose.Types.ObjectId("665100000000000000000001"),
				status: "inProgress",
				completedBy: [],
				notes: [],
			},
			{
				_id: new mongoose.Types.ObjectId("665200000000000000000003"),
				name: "Implementar componentes de navegación",
				description: "Construir la cabecera y el menú responsive a partir del diseño aprobado.",
				project_id: new mongoose.Types.ObjectId("665100000000000000000001"),
				status: "pending",
				completedBy: [],
				notes: [],
			},
		],
	},
	{
		_id: new mongoose.Types.ObjectId("665100000000000000000002"),
		name: "Portal de clientes",
		client: "Norte Logística",
		description: "Portal privado para consultar pedidos, documentación y actualizaciones de servicio.",
		manager: marco._id,
		team: [ana._id],
		tasks: [
			{
				_id: new mongoose.Types.ObjectId("665200000000000000000004"),
				name: "Revisar requisitos del portal",
				description: "Recopilar los flujos prioritarios y validar permisos con el cliente.",
				project_id: new mongoose.Types.ObjectId("665100000000000000000002"),
				status: "underReview",
				completedBy: [ana._id],
				notes: [
					{
						content: "Pendiente confirmar qué documentos estarán disponibles por pedido.",
						createdBy: marco._id,
						task: new mongoose.Types.ObjectId("665200000000000000000004"),
					},
				],
			},
			{
				_id: new mongoose.Types.ObjectId("665200000000000000000005"),
				name: "Diseñar el panel de pedidos",
				description: "Proponer una vista clara del estado y el historial de cada pedido.",
				project_id: new mongoose.Types.ObjectId("665100000000000000000002"),
				status: "onHold",
				completedBy: [],
				notes: [],
			},
		],
	},
];

const seedTokens = [
	{
		token: "local-seed-confirmation-token-lucia",
		user: lucia._id,
	},
];

if (!process.env.MONGO_URI) {
	throw new Error("MONGO_URI no está definido. Carga backend/.env al ejecutar el script.");
}

try {
	await mongoose.connect(process.env.MONGO_URI);

	await Promise.all([
		UserModel.deleteMany({ _id: { $in: seedUsers.map(({ _id }) => _id) } }),
		ProjectModel.deleteMany({ _id: { $in: seedProjects.map(({ _id }) => _id) } }),
		TokenModel.deleteMany({ token: { $in: seedTokens.map(({ token }) => token) } }),
	]);

	await UserModel.create(seedUsers);
	await ProjectModel.create(seedProjects);
	await TokenModel.create(seedTokens);

	console.log("Datos iniciales creados: 3 usuarios, 2 proyectos y 1 token de confirmación.");
} catch (error) {
	console.error("No se pudieron crear los datos iniciales:", error);
	process.exitCode = 1;
} finally {
	await mongoose.disconnect();
}
