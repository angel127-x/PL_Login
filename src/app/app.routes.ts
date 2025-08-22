import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.routes),
  },
  {
    canMatch: [authGuard],
    path: "usuario",
    loadChildren: () => import("./core/admin/usuario/usuario.routes").then(m => m.routes)
  },
  {
    path: "**",
    redirectTo: "usuario"
  }
];
