import { Component } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo } from '../../../services/todo';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-state-demo',
  imports: [CommonModule, FormsModule, AsyncPipe],
  templateUrl: './state-demo.html',
  styleUrl: './state-demo.css',
})
export class StateDemo {
  todos$: Observable<Todo[]>;
  completedCount$: Observable<number>;
  newTodoTitle = '';

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.getTodos();
    this.completedCount$ = this.todoService.getCompletedCount();
  }

  addTodo() {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
    }
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id);
  }
}
