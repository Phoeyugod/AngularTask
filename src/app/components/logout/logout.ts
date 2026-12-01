import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MessageService } from '../../services/message';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.scss',
})
export class Logout {

  constructor(
    private authService: AuthService,
    private messageService: MessageService,
    private router: Router
  ) {}


  logout(){
    this.authService.logout();
    this.messageService.show('success', 'Success', 'Logout successful', 'bi-check-circle-fill');
    this.router.navigate(['/login']);
  }
}
