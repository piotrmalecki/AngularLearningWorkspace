import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos$ = new BehaviorSubject<Todo[]>([
    { id: 1, title: 'Learn Angular', completed: true },
    { id: 2, title: 'Build a project', completed: false },
    { id: 3, title: 'Master RxJS', completed: false },
  ]);

  private nextId = 4;

  // Expose as observable (read-only)
  getTodos(): Observable<Todo[]> {
    return this.todos$.asObservable();
  }

  // Derived state: completed count
  getCompletedCount(): Observable<number> {
    return this.todos$.pipe(
      map(todos => todos.filter(t => t.completed).length)
    );
  }

  // Actions
  addTodo(title: string): void {
    const currentTodos = this.todos$.value;
    const newTodo: Todo = { id: this.nextId++, title, completed: false };
    this.todos$.next([...currentTodos, newTodo]);
  }

  toggleTodo(id: number): void {
    const currentTodos = this.todos$.value;
    const updatedTodos = currentTodos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    this.todos$.next(updatedTodos);
  }

  deleteTodo(id: number): void {
    const currentTodos = this.todos$.value;
    this.todos$.next(currentTodos.filter(todo => todo.id !== id));
  }
}
