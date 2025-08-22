import { Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from './service/usuario.service';
import { Usuario as IUsuario } from './model/usuario';
import { ListaUsuario } from "./lista-usuario/lista-usuario";
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-usuario',
  imports: [ListaUsuario, RouterModule],
  templateUrl: './usuario.html',
  styleUrl: './usuario.scss'
})
export class Usuario implements OnInit{

  private usuarioService = inject(UsuarioService)
  public listaUsuario: IUsuario[] = []

  ngOnInit(): void {
    this.usuarioGetAll()
  }

  usuarioGetAll(){
    this.usuarioService.usuarioGetAll().subscribe({
      next: result => {
        this.listaUsuario = result
      }
    })
  }

}
