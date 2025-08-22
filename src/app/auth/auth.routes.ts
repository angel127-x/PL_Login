import { Routes } from "@angular/router";


export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import("./login/login").then(m => m.Login)
    },
    {
        path: "registro",
        loadComponent: () => import("./register/register").then(m => m.Register)
    }
    
]