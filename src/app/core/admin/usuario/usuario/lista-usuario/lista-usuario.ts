import { Component, input } from '@angular/core';
import { Usuario } from '../model/usuario';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-lista-usuario',
  imports: [RouterModule],
  templateUrl: './lista-usuario.html',
  styleUrl: './lista-usuario.scss'
})
export class ListaUsuario {

  public listaUsuario = input<Usuario[]>()

  private role = localStorage.getItem("useRol")

  tieneRol(roles: string[]){

    if (!this.role) return false
    
    return roles.includes(this.role)
  }
}
