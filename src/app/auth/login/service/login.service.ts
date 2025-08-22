import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, tap } from 'rxjs';
import { Result } from './../../../core/models/result';
import { Auth } from './../models/login';
import { Usuario } from '../../../core/admin/usuario/usuario/model/usuario';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private http = inject(HttpClient)
  private authService = inject(AuthService)
  private URL_API = 'http://localhost:5087/api/Login/Login'
  
  login(login: Auth): Observable<Result>{
    return this.http.post<Result>(`${this.URL_API}`, login).pipe(
      tap(result => {
        const usuario = result.object as Usuario
        console.log(usuario.auth.token)
        console.log(usuario.auth.rol.nombreRol)

        this.authService.setAuthToken(usuario.auth.token)
        localStorage.setItem("useRol", usuario.auth.rol.nombreRol)
      })
    )
  }
  
}
