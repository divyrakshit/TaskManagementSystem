import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent implements OnInit {
  taskForm: FormGroup;
  isEditMode = false;
  taskId: string | null = null;
  isLoading = false;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: [''],
      isCompleted: [false]
    });
  }

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.isEditMode = true;
      this.loadTask(this.taskId);
    }
  }

  loadTask(id: string): void {
    this.isLoading = true;
    this.taskService.getTask(id).subscribe({
      next: (task) => {
        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          isCompleted: task.isCompleted
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching task', err);
        this.isLoading = false;
        this.router.navigate(['/']);
      }
    });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) return;

    this.isSubmitting = true;
    const taskData: Task = this.taskForm.value;

    if (this.isEditMode && this.taskId) {
      taskData.id = this.taskId;
      this.taskService.updateTask(this.taskId, taskData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
          console.error('Error updating task', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.taskService.createTask(taskData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (err) => {
          console.error('Error creating task', err);
          this.isSubmitting = false;
        }
      });
    }
  }
}
