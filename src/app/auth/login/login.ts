import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { LoginService } from '../login/service/login.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private loginService = inject(LoginService)

  fb: FormGroup
  correo: FormControl
  contraseña: FormControl

  private router = inject(Router)

  constructor(){
    this.correo = new FormControl()
    this.contraseña = new FormControl()

    this.fb = new FormGroup({
      correo: this.correo,
      contraseña: this.contraseña
    })
  }

  enviarLogin(){
    this.loginService.login(this.fb.value).subscribe({
      next: result => {
        console.log(result)
        if(result.correct){

          alert("Bienvenido")
          this.router.navigateByUrl("/usuario")
        }else{
          alert("Autentificacion incorrecta")
        }
      }
    })
  }
}
