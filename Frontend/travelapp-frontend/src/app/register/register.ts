import { Component } from '@angular/core';
import { UserService } from '../user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone:false,
  templateUrl: './register.html'
})
export class Register {

  registerData = {
    username: '',
    name: '',
    email: '',
    password: ''
  };

  message = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register() {
    this.userService.register(this.registerData).subscribe({
      next: (res) => {
        console.log('Register success:', res);
        this.message = 'Registration successful! Redirecting to login...';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        console.error('Register error:', err);
        this.message = err.error?.message || 'Registration failed!';
      }
    });
  }
}
