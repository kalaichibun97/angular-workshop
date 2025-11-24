import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

interface Statistics {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;
}

@Component({
  selector: 'app-statistics',
  imports: [CommonModule],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss',
})
export class StatisticsComponent implements OnInit, OnDestroy {
  stats: Statistics = {
    total: 0,
    completed: 0,
    pending: 0,
    completionRate: 0,
  };

  recentTodos: Todo[] = [];
  oldestTodos: Todo[] = [];

  private destroy$ = new Subject<void>();

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    // Get statistics
    this.todoService
      .getStatistics()
      .pipe(takeUntil(this.destroy$))
      .subscribe(stats => {
        this.stats = stats;
      });

    // Get all todos for additional analysis
    this.todoService
      .getTodos()
      .pipe(takeUntil(this.destroy$))
      .subscribe(todos => {
        // Get 5 most recent todos
        this.recentTodos = [...todos]
          .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
          .slice(0, 5);

        // Get 5 oldest incomplete todos
        this.oldestTodos = [...todos]
          .filter(todo => !todo.completed)
          .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
          .slice(0, 5);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  getProgressBarWidth(): string {
    return `${this.stats.completionRate}%`;
  }

  getProgressBarColor(): string {
    if (this.stats.completionRate >= 75) return 'bg-green-500';
    if (this.stats.completionRate >= 50) return 'bg-blue-500';
    if (this.stats.completionRate >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  }
}
