import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templates-demo',
  imports: [CommonModule, FormsModule],
  templateUrl: './templates-demo.html',
  styleUrl: './templates-demo.css',
})
export class TemplatesDemo {
  // Property binding
  imageUrl = 'https://angular.dev/assets/images/press-kit/icon.svg';
  isDisabled = false;
  customClass = 'highlight';

  // Event binding
  clickCount = 0;

  // Two-way binding
  username = '';

  // Structural directives
  showContent = true;
  items = ['Apple', 'Banana', 'Cherry', 'Date'];

  onClick() {
    this.clickCount++;
  }

  reset() {
    this.clickCount = 0;
    this.username = '';
  }
}
