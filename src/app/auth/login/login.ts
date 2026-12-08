import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  usuario = '';
  password = '';
  mensaje = '';

  constructor(private router: Router) {}

  ingresar(): void {
    if (this.usuario.trim() && this.password.trim()) {
      this.router.navigate(['/citas']);
    } else {
      this.mensaje = 'Ingresa usuario y contraseña.';
    }
  }
}