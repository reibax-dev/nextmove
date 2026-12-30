import { Link } from "react-router-dom"


export default function CreatedProjectView() {
  return (
    <>
        <h1 className="text-5xl font-black">Crear Proyecto</h1>
        <p className="text-3xl font-light">Completa el formulario para comenzar con tu Proyecto</p>

        <nav className="my-5">
            <Link className="bg-red-400 hover:bg-red-600 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors " 
            to= '/'
            >
            Volver al Proyecto 
            </Link>

        </nav>
    </>
  )
}
