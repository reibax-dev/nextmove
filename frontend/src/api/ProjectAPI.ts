import api from "@/lib/axios";
import type { ProjectFormData } from "@/types";
import { dashboardProjectSchema } from "@/types";
import { isAxiosError } from "axios";


export async function createProject(formData: ProjectFormData) {
    try {
        const {data} = await api.post('/projects', formData)
        return data
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error ?? 'No se ha podido crear el proyecto', { cause: error })
        }
        throw error
    }
} 

export async function getProjets () {
    try {
            const {data} =  await api('/projects') 
            const response = dashboardProjectSchema.safeParse(data.data)
            if ( response.success) {
                return response.data
            }
            
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error ?? 'No se ha podido crear el proyecto', { cause: error })
        }
        throw error
    }
} 