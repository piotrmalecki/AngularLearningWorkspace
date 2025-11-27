import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  id: number;
  name: string;
}

@Component({
  selector: 'app-performance-demo',
  imports: [CommonModule],
  templateUrl: './performance-demo.html',
  styleUrl: './performance-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PerformanceDemo {
  items: Item[] = [];
  renderCount = 0;

  constructor() {
    this.generateItems();
  }

  generateItems() {
    this.items = Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      name: `Item ${i + 1}`
    }));
  }

  // Without trackBy: Angular re-renders all items
  addItemBad() {
    this.items.push({
      id: this.items.length + 1,
      name: `Item ${this.items.length + 1}`
    });
    // Create new array reference for OnPush
    this.items = [...this.items];
  }

  // With trackBy: Angular only renders new item
  addItemGood() {
    const newItem: Item = {
      id: this.items.length + 1,
      name: `Item ${this.items.length + 1}`
    };
    this.items = [...this.items, newItem];
  }

  // trackBy function returns unique identifier
  trackById(index: number, item: Item): number {
    return item.id;
  }

  shuffleItems() {
    const shuffled = [...this.items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    this.items = shuffled;
  }

  reset() {
    this.renderCount = 0;
    this.generateItems();
  }
}
