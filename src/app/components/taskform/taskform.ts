
import {
  Component,
  Output,
  EventEmitter,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  RouterModule,
  ActivatedRoute,
  Router
} from '@angular/router';

import { TaskItem } from '../../interfaces/task';
import { ApiService } from '../../services/api.service';
import { MessageService } from '../../services/message';

@Component({
  selector: 'app-taskform',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './taskform.html',
  styleUrl: './taskform.scss',
})
export class Taskform implements OnInit {

  @Output() taskAdded = new EventEmitter<TaskItem>();
  @Output() cancelled = new EventEmitter<void>();

  constructor(
    private apiService: ApiService,
    private messageService: MessageService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  newTask: TaskItem = {
    id: 0,
    userId: 0,
    title: '',
    description: '',
    deadline: '',
    completed: false
  };

  taskID: number | null = null;
  isEditMode = false;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');

      if (id) {
        this.taskID = Number(id);
        this.isEditMode = true;
        this.loadTask();
      } else {
        this.taskID = null;
        this.isEditMode = false;
      }
    });
  }

  // FELADAT BETÖLTÉSE
  loadTask(): void {
    if (this.taskID === null) return;

    this.apiService.select('tasks', this.taskID.toString()).subscribe({
      next: (res: any) => {

        console.log('Betöltött feladat:', res);

        const task = Array.isArray(res)
          ? res[0]
          : res.task ?? res.data ?? res;

        if (!task) {
          console.error('Task not found!');
          return;
        }

        this.newTask = {
          id: Number(task.id),
          userId: Number(task.userId ?? task.user_id ?? 0),
          title: task.title ?? '',
          description: task.description ?? '',
          deadline: task.deadline
            ? String(task.deadline).substring(0, 10)
            : '',
          completed: Boolean(Number(task.completed))
        };

        console.log('Űrlap adatai:', this.newTask);

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Task loading error:', err);

        this.messageService.show(
          'danger',
          'Error',
          'Failed to load task!',
          'bi-x-circle-fill'
        );
      }
    });
  }

  // FELADAT MENTÉSE
  submitTask(): void {

    if (
      !this.newTask.title.trim() ||
      !this.newTask.deadline
    ) {
      return;
    }

    // MEGLÉVŐ FELADAT MÓDOSÍTÁSA
    if (this.isEditMode && this.taskID !== null) {

      this.apiService.update(
        'tasks',
        this.taskID.toString(),
        this.newTask
      ).subscribe({

        next: (res: any) => {
          console.log('Task updated:', res);

          this.messageService.show(
            'success',
            'Success',
            'Task updated successfully!',
            'bi-check-circle-fill'
          );

          this.router.navigate(['/tasks']);
        },

        error: (err: any) => {
          console.error('Update error:', err);
          console.error('Backend response:', err.error);

          this.messageService.show(
            'danger',
            'Error',
            'Failed to update task!',
            'bi-x-circle-fill'
          );
        }
      });

    } else {

      // ÚJ FELADAT LÉTREHOZÁSA
      this.apiService.insert(
        'tasks',
        this.newTask
      ).subscribe({

        next: (res: any) => {
          console.log('Task created:', res);

          this.messageService.show(
            'success',
            'Success',
            'Task added successfully!',
            'bi-check-circle-fill'
          );

          this.router.navigate(['/tasks']);
        },

        error: (err: any) => {
          console.error('Insert error:', err);
          console.error('Backend response:', err.error);

          this.messageService.show(
            'danger',
            'Error',
            'Failed to add task!',
            'bi-x-circle-fill'
          );
        }
      });
    }
  }

  // MÉGSE
  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
