import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Result } from '../models/result';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private http = inject(HttpClient)
  private API_URL = 'http://localhost:5087/api/Producto/ProductoGetAll'

  getProducto(){
    return this.http.get<Result>(`${this.API_URL}`)
  }
  
}
