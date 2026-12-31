import { Link , useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useMutation } from '@tanstack/react-query'
import { toast } from "react-toastify"
import ProjectForm from "@/components/projects/ProjectForm"
import type { ProjectFormData } from "@/types"
import { createProject} from "@/api/ProjectAPI"



export default function CreatedProjectView() {

    const navigate = useNavigate()

    const initialvalues : ProjectFormData = {
            name: "",
            client: "",
            description: ""
    }
    const {register, handleSubmit, formState:{errors}} = useForm({defaultValues: initialvalues})

    const {mutate} = useMutation({
        mutationFn: createProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data.message ?? 'Proyecto creado correctamente')
            navigate('/')
        }
    })

    const handleForm = (formData : ProjectFormData) => mutate(formData)
           
    

  return (
    <>
        <div className="max-w-3xl mx-auto" >
            <h1 className="text-5xl font-black">Crear Proyecto</h1>
            <p className="text-3xl font-light">Completa el formulario para comenzar con tu Proyecto</p>

            <nav className="my-5">
                <Link className="bg-red-400 hover:bg-red-600 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors " 
                to= '/'
                >
                Volver al Proyecto 
                </Link>

            </nav>

            <form   className="mt-10 bg-white shadow-lg p-10 rounded-lg "
                    onSubmit={handleSubmit(handleForm)}
                    noValidate
            >
                <ProjectForm
                    register={register}
                    errors={errors}
                />


                <input  className="bg-blue-400 hover:bg-blue-700 w-full p-3 text-white uppercase font-bold cursor-pointer transition-colors "
                        type="submit"
                        value='Crear Proyecto'
                
                />
            </form>



        </div>

    </>
  )
}


