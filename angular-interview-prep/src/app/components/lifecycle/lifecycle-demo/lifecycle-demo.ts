import { Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked,
         AfterViewInit, AfterViewChecked, OnDestroy, Input, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle-demo',
  imports: [FormsModule],
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css',
})
export class LifecycleDemo implements OnChanges, OnInit, DoCheck, AfterContentInit,
                                      AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  @Input() inputValue: string = '';

  logs: string[] = [];
  counter = 0;

  constructor() {
    this.log('Constructor called');
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.log(`ngOnChanges - input changed: ${JSON.stringify(changes)}`);
  }

  ngOnInit(): void {
    this.log('ngOnInit - component initialized');
  }

  ngDoCheck(): void {
    this.log(`ngDoCheck - change detection run #${++this.counter}`);
  }

  ngAfterContentInit(): void {
    this.log('ngAfterContentInit - content projected');
  }

  ngAfterContentChecked(): void {
    this.log('ngAfterContentChecked - content checked');
  }

  ngAfterViewInit(): void {
    this.log('ngAfterViewInit - view initialized');
  }

  ngAfterViewChecked(): void {
    this.log('ngAfterViewChecked - view checked');
  }

  ngOnDestroy(): void {
    this.log('ngOnDestroy - cleanup before destruction');
    console.log('Component destroyed!');
  }

  private log(message: string): void {
    const timestamp = new Date().toLocaleTimeString();
    this.logs.push(`[${timestamp}] ${message}`);
    console.log(message);

    // Keep only last 20 logs to avoid memory issues
    if (this.logs.length > 20) {
      this.logs = this.logs.slice(-20);
    }
  }

  triggerChangeDetection(): void {
    // This will trigger ngDoCheck, AfterContentChecked, AfterViewChecked
    this.counter = this.counter;
  }

  clearLogs(): void {
    this.logs = [];
    this.counter = 0;
  }
}
