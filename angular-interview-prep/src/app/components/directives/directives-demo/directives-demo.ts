import { Component } from '@angular/core';
import { Highlight } from '../../../directives/highlight';
import { Unless } from '../../../directives/unless';

@Component({
  selector: 'app-directives-demo',
  imports: [Highlight, Unless],
  templateUrl: './directives-demo.html',
  styleUrl: './directives-demo.css',
})
export class DirectivesDemo {
  showContent = true;

  toggleContent() {
    this.showContent = !this.showContent;
  }
}
