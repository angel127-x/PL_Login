import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';

export const authGuard: CanMatchFn = (route, segments) => {
  
  const tokenActivo = localStorage.getItem("authToken")
  console.log(tokenActivo)
  const router = inject(Router)

  if (!tokenActivo) {
    console.log("Token inactivo")
    return router.navigateByUrl("")
  }
  
  return true;
};
