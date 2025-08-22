import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenExpirationTimer: any;

  private router = inject(Router)

  // Método para guardar el token y programar el cierre automático
  setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
    this.setAutoLogout(token);
  }

  // Método para programar el cierre de sesión automático
  private setAutoLogout(token: string): void {
    // Limpiar el temporizador anterior si existe
    if (this.tokenExpirationTimer) {
      clearTimeout(this.tokenExpirationTimer);
    }

    // Decodificar el token para obtener la fecha de expiración
    const payload = this.decodeToken(token);
    if (!payload || !payload.exp) return;

    // Calcular el tiempo restante en milisegundos
    const expiresIn = payload.exp * 1000 - Date.now();

    // Programar el cierre de sesión
    this.tokenExpirationTimer = setTimeout(() => {
      this.logout();
    }, expiresIn);
  }

  // Método para cerrar sesión
  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('useRol');
    if (this.tokenExpirationTimer) {
      clearTimeout(this.tokenExpirationTimer);
    }
    this.router.navigate(['']);
  }

  // Método para decodificar el token JWT
  private decodeToken(token: string): any {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      return JSON.parse(payloadJson);
    } catch (e) {
      console.error('Error decodificando el token:', e);
      return null;
    }
  }

  // Método para verificar si el token está expirado
  isTokenExpired(token: string): boolean {
    const payload = this.decodeToken(token);
    if (!payload || !payload.exp) return true;
    
    return payload.exp * 1000 < Date.now();
  }
}
