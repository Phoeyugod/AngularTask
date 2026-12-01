
import { Component } from '@angular/core';
import { MessageService } from '../../services/message';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})

export class Login {

  user: User = {
    ID: 0,
    name: '',
    email: '',
    password: '',
    role: 'user',
  };

  constructor(
    private messageService: MessageService,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.apiService.login('users', this.user).subscribe({
      next: (res: any) => {

        console.log('Login response:', res);

        this.authService.login(res.token);

        this.messageService.show(
          'success',
          'Success',
          'Login successful',
          'bi-check-circle-fill'
        );

        this.router.navigate(['/tasks']);
      },

      error: (err: any) => {
        this.messageService.show(
          'danger',
          'Error',
          'Login failed',
          'bi-x-circle-fill'
        );
      }
    });
  }
}
