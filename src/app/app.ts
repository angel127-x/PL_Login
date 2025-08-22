import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from "./shared/components/nav-bar/nav-bar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'PL_Login';

  estaLogueado(){
    const token = localStorage.getItem("authToken")

    if (token) {
        return true
    }else{
      return false
    }
  }
}
