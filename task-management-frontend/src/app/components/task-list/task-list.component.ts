import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  isLoading = true;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching tasks', err);
        this.isLoading = false;
      }
    });
  }

  deleteTask(id: string | undefined): void {
    if (!id) return;
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id).subscribe({
        next: () => {
          this.tasks = this.tasks.filter(t => t.id !== id);
        },
        error: (err) => console.error('Error deleting task', err)
      });
    }
  }

  toggleCompletion(task: Task): void {
    const updatedTask = { ...task, isCompleted: !task.isCompleted };
    if (task.id) {
      this.taskService.updateTask(task.id, updatedTask).subscribe({
        next: () => {
          task.isCompleted = updatedTask.isCompleted;
        },
        error: (err) => console.error('Error updating task', err)
      });
    }
  }
}
