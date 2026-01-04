import { Component } from '@angular/core';
import { UserService } from '../user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html'
})
export class Login {

  loginData = {
    email: '',
    password: ''
  };

  message = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login() {
    this.userService.login(this.loginData).subscribe({
      next: (res) => {
        // SAVE USER
        localStorage.setItem('user', JSON.stringify(res));

        this.message = 'Login successful';

        // 🔴 THIS LINE WAS MISSING
        this.router.navigate(['/bookings']);
      },
      error: () => {
        this.message = 'Login failed';
      }
    });
  }
}
