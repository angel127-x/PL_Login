import { Routes } from "@angular/router";
import { Usuario } from "./usuario/usuario";

export const routes: Routes = [
    {
        path: "",
        component: Usuario
    },
    {
        path: "form",
        loadComponent: () => import("./usuario/form-usuario/form-usuario").then(m => m.FormUsuario)
    },
    {
        
        path:"form/:idUsuario",
        loadComponent: () => import("./usuario/form-usuario/form-usuario").then(m => m.FormUsuario)
    }
]