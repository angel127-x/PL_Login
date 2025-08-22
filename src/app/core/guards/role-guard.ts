import { CanActivateFn } from '@angular/router';

export const roleGuard = (roles: string[]): CanActivateFn => {
  return () => {
    const role = localStorage.getItem("useRol")
    console.log(role)

    if(!role) return false

    return roles.includes(role);
  }
};
