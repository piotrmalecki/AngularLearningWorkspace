import { Component, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent implements AfterViewInit {
  @ViewChild(Child) childComponent!: Child;
  @ViewChild('myInput') inputElement!: ElementRef<HTMLInputElement>;

  childMessage = '';

  ngAfterViewInit() {
    // Access child component after view initialization
    this.childMessage = this.childComponent.sayHello();
  }

  callChildMethod() {
    this.childComponent.increment();
    this.childMessage = this.childComponent.sayHello();
  }

  focusInput() {
    this.inputElement.nativeElement.focus();
  }
}
