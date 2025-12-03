import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})

export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}


  ngOnInit(): void {
  if (this.authService.isLoggedIn()) {
    this.router.navigate(['/products']);
  }
}

  login() {
    this.authService.login(this.email, this.password).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.errorMessage = 'Usuario o contraseña incorrectos'
    });
  }

}
