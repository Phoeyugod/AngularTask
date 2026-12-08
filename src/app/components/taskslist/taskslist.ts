
import { Component, Output, Input, EventEmitter } from '@angular/core';
import { TaskItem } from '../../interfaces/task';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-taskslist',
  imports: [CommonModule],
  templateUrl: './taskslist.html',
  styleUrl: './taskslist.scss',
})
export class Taskslist {

  constructor(private router: Router) {}

  @Input() tasks: TaskItem[] = [];

  @Output() taskAdded = new EventEmitter<TaskItem>();
  @Output() taskEdited = new EventEmitter<TaskItem>();
  @Output() taskDeleted = new EventEmitter<TaskItem>();


  addTask(): void {
    this.router.navigate(['/tasks/new']);
  }

  editTask(task: TaskItem): void {
    this.router.navigate(['/tasks/edit', task.id]);
  }


  deleteTask(task: TaskItem): void {
    this.taskDeleted.emit(task);
  }
}
