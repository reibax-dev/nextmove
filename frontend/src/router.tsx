import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import DashboardView from "@/views/DashboardView";
import CreatedProjectView from "@/views/projects/CreatedProjectView";
import EditProjectView from "./views/projects/EditProjectView";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardView />} index />{" "}
          {/* pagina principal */}
          <Route
            path="/projects/created"
            element={<CreatedProjectView />}
            index
          />{" "}
          {/* pagina crear proyectos */}
          <Route
            path="/projects/:projectId/edit"
            element={<EditProjectView />}
            index
          />{" "}
          {/* pagina editar proyectos */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
