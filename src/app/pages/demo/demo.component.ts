import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DemoItem {
  id: number;
  name: string;
  status: 'active' | 'inactive' | 'pending';
}

@Component({
  selector: 'app-demo',
  imports: [CommonModule],
  templateUrl: './demo.component.html',
  styleUrl: './demo.component.scss',
})
export class DemoComponent {
  // Demo data for @for
  items: DemoItem[] = [
    { id: 1, name: 'Item One', status: 'active' },
    { id: 2, name: 'Item Two', status: 'inactive' },
    { id: 3, name: 'Item Three', status: 'pending' },
    { id: 4, name: 'Item Four', status: 'active' },
    { id: 5, name: 'Item Five', status: 'inactive' },
  ];

  // Demo data for @if/@else
  showContent = true;
  userRole: 'admin' | 'user' | 'guest' = 'user';
  isLoading = false;
  errorMessage: string | null = null;

  // Methods
  toggleContent(): void {
    this.showContent = !this.showContent;
  }

  changeRole(role: 'admin' | 'user' | 'guest'): void {
    this.userRole = role;
  }

  simulateLoading(): void {
    this.isLoading = true;
    this.errorMessage = null;

    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  simulateError(): void {
    this.isLoading = false;
    this.errorMessage = 'An error occurred while loading data!';
  }

  clearError(): void {
    this.errorMessage = null;
  }

  addItem(): void {
    const newId = Math.max(...this.items.map(i => i.id)) + 1;
    const statuses: Array<'active' | 'inactive' | 'pending'> = ['active', 'inactive', 'pending'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    this.items.push({
      id: newId,
      name: `Item ${this.getNumberName(newId)}`,
      status: randomStatus,
    });
  }

  removeItem(id: number): void {
    this.items = this.items.filter(item => item.id !== id);
  }

  trackByItemId(index: number, item: DemoItem): number {
    return item.id;
  }

  private getNumberName(num: number): string {
    const names = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
    return names[num - 1] || num.toString();
  }
}
