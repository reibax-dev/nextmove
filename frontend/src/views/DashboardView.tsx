import { Link } from "react-router-dom"

export default function DashboardView() {
  return (
    <>

        <h1 className="text-5xl font-black">Proyectos</h1>
        <p className="text-3xl font-light">Controla y Organiza tus Proyectos</p>

        <nav className="my-5">
            <Link className="bg-red-400 hover:bg-red-600 px-10 py-3 text-white text-xl font-bold cursor-pointer transition-colors " 
            to= '/project/created'
            >
            Nuevo Proyecto 
            </Link>

        </nav>
    

    </>
  )
}
