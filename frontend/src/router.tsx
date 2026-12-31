
import { BrowserRouter , Routes , Route } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import DashboardView from "@/views/DashboardView";
import CreatedProjectView from "@/views/projects/CreatedProjectView";

export default function Router() {

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout/>}>
                    <Route path="/" element={<DashboardView/>} index/>   {/* pagina principal */}
                    <Route path='/project/created' element={<CreatedProjectView/>} index/>   {/* pagina principal */}

                </Route>    
            </Routes>        
        </BrowserRouter>

    )
}