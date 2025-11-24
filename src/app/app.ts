import { NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NgIf,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
 constructor(private router: Router) {}

  get isLoggedIn() {
    return localStorage.getItem('LoggedIn') === 'name';
    localStorage.clear();
  }

  logout() {
    localStorage.removeItem('LoggedIn');
    this.router.navigate(['/login']);
  }
}
