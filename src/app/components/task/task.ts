import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { MessageService } from '../../services/message';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { Taskslist } from '../taskslist/taskslist';
import { TaskItem } from '../../interfaces/task';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task',
  imports: [Taskslist, CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task implements OnInit {

  constructor(
    private apiService: ApiService,
    private messageService: MessageService,
    private authService: AuthService,
    private router: Router
  ) {}

  private cdr = inject(ChangeDetectorRef);

  tasks: TaskItem[] = [];

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
  this.apiService.selectAll('tasks').subscribe({
    next: (res: any) => {
      console.log('Tasks fetched successfully:', res);

      this.tasks = Array.isArray(res)
        ? res
        : res.tasks ?? res.data ?? [];

      console.log('Tasks array:', this.tasks);

      this.cdr.detectChanges();
    },
    error: (err: any) => {
      console.error('Task loading error:', err);

      this.messageService.show(
        'danger',
        'Error',
        'Failed to fetch tasks',
        'bi-x-circle-fill'
      );
    }
  });
}

addTask(task: TaskItem): void {
  console.log('Küldendő task:', task);

  this.apiService.insert('tasks', task).subscribe({
    next: (res: any) => {
      console.log('Sikeres mentés:', res);

      this.messageService.show(
        'success',
        'Success',
        'Task added successfully!',
        'bi-check-circle-fill'
      );

      this.loadTasks();
    },
    error: (err: any) => {
      console.error('Task mentési hiba:', err);
      console.error('Backend válasz:', err.error);

      this.messageService.show(
        'danger',
        'Error',
        'Failed to add task!',
        'bi-x-circle-fill'
      );
    }
  });
}
  editTask(task: TaskItem): void {
    this.router.navigate(['/tasks/edit', task.id]);
  }

deleteTask(task: TaskItem): void {
  if (confirm(`Are you sure you want to delete the task: "${task.title}"?`)) {
    this.apiService.delete('tasks', task.id.toString()).subscribe({
      next: (res: any) => {
        console.log('Task deleted:', res);

        this.messageService.show(
          'success',
          'Success',
          'Task deleted successfully!',
          'bi-check-circle-fill'
        );

        this.loadTasks();
      },
      error: (err: any) => {
        console.error('Delete error:', err);
        console.error('Backend response:', err.error);

        this.messageService.show(
          'danger',
          'Error',
          'Failed to delete task!',
          'bi-x-circle-fill'
        );
      }
    });
  }
}


}

