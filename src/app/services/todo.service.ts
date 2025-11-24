import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Todo, CreateTodoDto, UpdateTodoDto } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private readonly STORAGE_KEY = 'angular_todos';
  private todosSubject: BehaviorSubject<Todo[]>;
  public todos$: Observable<Todo[]>;

  constructor() {
    const initialTodos = this.loadFromStorage();
    this.todosSubject = new BehaviorSubject<Todo[]>(initialTodos);
    this.todos$ = this.todosSubject.asObservable();
  }

  // Get all todos
  getTodos(): Observable<Todo[]> {
    return this.todos$;
  }

  // Get todo by id
  getTodoById(id: string): Observable<Todo | undefined> {
    return this.todos$.pipe(
      map(todos => todos.find(todo => todo.id === id))
    );
  }

  // Get completed todos
  getCompletedTodos(): Observable<Todo[]> {
    return this.todos$.pipe(
      map(todos => todos.filter(todo => todo.completed))
    );
  }

  // Get pending todos
  getPendingTodos(): Observable<Todo[]> {
    return this.todos$.pipe(
      map(todos => todos.filter(todo => !todo.completed))
    );
  }

  // Get statistics
  getStatistics(): Observable<{
    total: number;
    completed: number;
    pending: number;
    completionRate: number;
  }> {
    return this.todos$.pipe(
      map(todos => {
        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const pending = total - completed;
        const completionRate = total > 0 ? (completed / total) * 100 : 0;

        return { total, completed, pending, completionRate };
      })
    );
  }

  // Create new todo
  createTodo(dto: CreateTodoDto): void {
    const currentTodos = this.todosSubject.value;
    const newTodo: Todo = {
      id: this.generateId(),
      title: dto.title,
      description: dto.description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const updatedTodos = [...currentTodos, newTodo];
    this.updateTodos(updatedTodos);
  }

  // Update todo
  updateTodo(id: string, dto: UpdateTodoDto): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          ...dto,
          updatedAt: new Date()
        };
      }
      return todo;
    });

    this.updateTodos(updatedTodos);
  }

  // Toggle todo completion
  toggleTodo(id: string): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          completed: !todo.completed,
          updatedAt: new Date()
        };
      }
      return todo;
    });

    this.updateTodos(updatedTodos);
  }

  // Delete todo
  deleteTodo(id: string): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.filter(todo => todo.id !== id);
    this.updateTodos(updatedTodos);
  }

  // Delete all completed todos
  deleteCompletedTodos(): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.filter(todo => !todo.completed);
    this.updateTodos(updatedTodos);
  }

  // Clear all todos
  clearAllTodos(): void {
    this.updateTodos([]);
  }

  // Private helper methods
  private updateTodos(todos: Todo[]): void {
    this.todosSubject.next(todos);
    this.saveToStorage(todos);
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  private loadFromStorage(): Todo[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const todos = JSON.parse(stored);
        // Convert date strings back to Date objects
        return todos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt)
        }));
      }
    } catch (error) {
      console.error('Error loading todos from storage:', error);
    }
    return [];
  }

  private saveToStorage(todos: Todo[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos to storage:', error);
    }
  }
}
