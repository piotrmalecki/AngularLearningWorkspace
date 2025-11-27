import { Component, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-change-detection-demo',
  imports: [],
  templateUrl: './change-detection-demo.html',
  styleUrl: './change-detection-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangeDetectionDemo {
  counter = 0;
  timestamp = Date.now();

  constructor(private cdr: ChangeDetectorRef) {}

  // This won't trigger change detection automatically with OnPush
  incrementWithoutDetection() {
    this.counter++;
    this.timestamp = Date.now();
    // Change detection won't run - UI won't update
  }

  // This manually triggers change detection
  incrementWithDetection() {
    this.counter++;
    this.timestamp = Date.now();
    this.cdr.markForCheck(); // Marks component to be checked in next CD cycle
  }

  // Detach from change detection tree
  detach() {
    this.cdr.detach();
  }

  // Reattach to change detection tree
  reattach() {
    this.cdr.reattach();
  }

  // Immediately run change detection
  detectChanges() {
    this.counter++;
    this.timestamp = Date.now();
    this.cdr.detectChanges(); // Runs change detection immediately
  }
}
