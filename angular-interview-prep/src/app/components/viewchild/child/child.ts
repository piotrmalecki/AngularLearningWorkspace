import { Component } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  message = 'Hello from Child!';
  counter = 0;

  increment() {
    this.counter++;
  }

  sayHello() {
    return `Child says: ${this.message}`;
  }
}
