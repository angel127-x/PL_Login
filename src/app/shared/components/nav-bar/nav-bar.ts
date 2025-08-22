import { Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/login/service/auth.service';

@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {

  private authService = inject(AuthService)
  logout(){
    this.authService.logout()
  }

  estaLogueado(){
    const token = localStorage.getItem("authToken")

    if (token) {
        return true
    }else{
      return false
    }
  }
}
