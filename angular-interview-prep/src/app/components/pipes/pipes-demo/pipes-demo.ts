import { Component } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe, PercentPipe, JsonPipe, UpperCasePipe, LowerCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExponentialPipe } from '../../../pipes/exponential-pipe';
import { ImpureFilterPipe } from '../../../pipes/impure-filter.pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [CommonModule, FormsModule, DatePipe, CurrencyPipe, PercentPipe, JsonPipe, UpperCasePipe,
            LowerCasePipe, ExponentialPipe, ImpureFilterPipe],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  // Data for built-in pipes
  today = new Date();
  price = 1234.56;
  percentage = 0.759;
  user = { name: 'John Doe', age: 30, email: 'john@example.com' };
  text = 'Angular Pipes are Awesome!';

  // Data for custom pipes
  number = 5;
  exponent = 3;

  // Data for impure pipe demo
  searchTerm = '';
  items = [
    { name: 'Apple' },
    { name: 'Banana' },
    { name: 'Cherry' },
    { name: 'Date' },
    { name: 'Elderberry' }
  ];

  addItem() {
    const fruits = ['Grape', 'Kiwi', 'Lemon', 'Mango', 'Orange', 'Peach'];
    const randomFruit = fruits[Math.floor(Math.random() * fruits.length)];
    this.items.push({ name: randomFruit });
  }

  // Trigger change detection
  triggerCD() {
    console.log('Change detection triggered');
  }
}
