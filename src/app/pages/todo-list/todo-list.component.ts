import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { TodoService } from '../../services/todo.service';
import { Todo, CreateTodoDto } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
})
export class TodoListComponent implements OnInit, OnDestroy {
  todos: Todo[] = [];
  newTodoTitle = '';
  newTodoDescription = '';
  editingTodoId: string | null = null;
  editTodoTitle = '';
  editTodoDescription = '';

  private destroy$ = new Subject<void>();

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todoService
      .getTodos()
      .pipe(takeUntil(this.destroy$))
      .subscribe(todos => {
        this.todos = todos;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onAddTodo(): void {
    if (this.newTodoTitle.trim()) {
      const dto: CreateTodoDto = {
        title: this.newTodoTitle.trim(),
        description: this.newTodoDescription.trim() || undefined,
      };

      this.todoService.createTodo(dto);
      this.newTodoTitle = '';
      this.newTodoDescription = '';
    }
  }

  onToggleTodo(id: string): void {
    this.todoService.toggleTodo(id);
  }

  onDeleteTodo(id: string): void {
    this.todoService.deleteTodo(id);
  }

  onStartEdit(todo: Todo): void {
    this.editingTodoId = todo.id;
    this.editTodoTitle = todo.title;
    this.editTodoDescription = todo.description || '';
  }

  onCancelEdit(): void {
    this.editingTodoId = null;
    this.editTodoTitle = '';
    this.editTodoDescription = '';
  }

  onSaveEdit(id: string): void {
    if (this.editTodoTitle.trim()) {
      this.todoService.updateTodo(id, {
        title: this.editTodoTitle.trim(),
        description: this.editTodoDescription.trim() || undefined,
      });
      this.onCancelEdit();
    }
  }

  onDeleteCompleted(): void {
    this.todoService.deleteCompletedTodos();
  }

  onClearAll(): void {
    if (confirm('Are you sure you want to delete all todos?')) {
      this.todoService.clearAllTodos();
    }
  }

  trackByTodoId(index: number, todo: Todo): string {
    return todo.id;
  }
}
