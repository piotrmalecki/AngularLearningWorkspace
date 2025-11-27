import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { login, logout, isLoggedIn } from '../../guards/auth-guard';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  get isAuthenticated() {
    return isLoggedIn();
  }

  login() {
    login();
  }

  logout() {
    logout();
  }
}
