

import { z } from "zod";

/** Proyectos */

export const projectSchema = z.object({

    _id : z.string(),
    name : z.string(),
    client : z.string(),
    description : z.string(),

})

export const dashboardProjectSchema = z.array(
    projectSchema.pick({
        _id: true,
        name: true,
        client: true,
        description: true,
    })
)

export type Project = z.infer<typeof projectSchema>
// export type ProjectFormData = Omit<Project, "client" | 'name' | 'description' >
export type ProjectFormData = Pick<Project, "client" | 'name' | 'description' >