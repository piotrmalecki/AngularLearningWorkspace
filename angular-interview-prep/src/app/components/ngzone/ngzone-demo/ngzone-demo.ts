import { Component, NgZone } from '@angular/core';

@Component({
  selector: 'app-ngzone-demo',
  imports: [],
  templateUrl: './ngzone-demo.html',
  styleUrl: './ngzone-demo.css',
})
export class NgzoneDemo {
  progress = 0;
  label = '';

  constructor(private zone: NgZone) {}

  // Run inside Angular zone - triggers change detection
  runInsideZone() {
    this.progress = 0;
    this.label = 'Inside Zone';
    this.processWithinAngular();
  }

  private processWithinAngular() {
    this.progress += 1;
    if (this.progress < 100) {
      setTimeout(() => this.processWithinAngular(), 10);
    }
  }

  // Run outside Angular zone - does NOT trigger change detection
  runOutsideZone() {
    this.progress = 0;
    this.label = 'Outside Zone';

    this.zone.runOutsideAngular(() => {
      this.processOutsideAngular();
    });
  }

  private processOutsideAngular() {
    this.progress += 1;
    if (this.progress < 100) {
      setTimeout(() => this.processOutsideAngular(), 10);
    } else {
      // Re-enter zone to update UI
      this.zone.run(() => {
        this.label = 'Outside Zone (completed)';
      });
    }
  }

  // Heavy computation outside zone, then re-enter to update
  runHeavyTask() {
    this.label = 'Processing...';

    this.zone.runOutsideAngular(() => {
      // Simulate heavy computation
      let result = 0;
      for (let i = 0; i < 1000000000; i++) {
        result += Math.sqrt(i);
      }

      // Re-enter zone to update UI
      this.zone.run(() => {
        this.label = 'Task completed!';
        this.progress = 100;
      });
    });
  }
}
