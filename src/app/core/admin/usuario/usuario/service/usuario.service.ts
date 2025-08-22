import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Result } from '../../../../models/result';
import { map, Observable } from 'rxjs';
import { Usuario } from '../model/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private API_URL = "http://localhost:5087/api/Usuario/"
  private http = inject(HttpClient)

  usuarioGetAll(): Observable<Usuario[]>{
    return this.http.get<Result>(`${this.API_URL}UsuarioGetAll`).pipe(
      map(result => result.objects)
    )
  }

  usuarioGetById(IdUsuario: number): Observable<Usuario>{
    return this.http.get<Result>(`${this.API_URL}UsuarioGetById/${IdUsuario}`).pipe(
      map(result => result.object as Usuario)
    )
  }
  
  usuarioAdd(usuario: Usuario): Observable<Result>{
    return this.http.post<Result>(`${this.API_URL}UsuarioAdd`, usuario)
  }

  usuarioUpdate(usuario: Usuario): Observable<Result>{
    return this.http.post<Result>(`${this.API_URL}UsuarioUpdate`, usuario)
  }
  
}
