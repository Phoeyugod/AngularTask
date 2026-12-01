import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { MessageService } from '../../services/message';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task implements OnInit {

  constructor(
    private apiService: ApiService,
    private messageService: MessageService,
    private authService: AuthService
  ) {}

  tasks: Task[] = [];
  
  ngOnInit(): void {
    this.apiService.selectAll('tasks').subscribe({
      next: (res: any) => {
        console.log('Tasks fetched successfully:', res);
      },
      error: (err: any) => {
        this.messageService.show(
          'danger',
          'Error',
          'Failed to fetch tasks',
          'bi-x-circle-fill'
        );
      }
    });
  }
}
