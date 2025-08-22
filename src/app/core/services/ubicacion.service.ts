import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { Result } from '../models/result';
import { map, Observable } from 'rxjs';
import { Colonia, Estado, Municipio } from '../models/ubicacion';

@Injectable({
  providedIn: 'root'
})
export class UbicacionService implements OnInit {

  private http = inject(HttpClient)
  private API_URL = "http://localhost:5087/api/Ubicacion/"

  ngOnInit(){
    this.getEstado()
  }

  getEstado():Observable<Estado[]>{
    return this.http.get<Result>(`${this.API_URL}EstadoGetAll`).pipe(
      map(result => result.objects)
    )
  }

  getMunicipio(idEstado: number):Observable<Municipio[]>{
    return this.http.get<Result>(`${this.API_URL}MunicipioGetAll/${idEstado}`).pipe(
      map(result => result.objects)
    )
  }

  getColonia(idMunicipio: number):Observable<Colonia[]>{
    return this.http.get<Result>(`${this.API_URL}ColoniaGetAll/${idMunicipio}`).pipe(
      map(result => result.objects)
    )
  }
  
}
