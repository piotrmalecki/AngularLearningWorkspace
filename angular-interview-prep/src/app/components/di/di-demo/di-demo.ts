import { Component, inject } from '@angular/core';
import { LOGGER_TOKEN, SimpleLogger } from '../../../di/logger.providers';
import { User } from '../../../services/user';

@Component({
  selector: 'app-di-demo',
  imports: [],
  templateUrl: './di-demo.html',
  styleUrl: './di-demo.css',
})
export class DiDemo {
  // Inject multi-provider token (gets all registered providers)
  private loggers = inject(LOGGER_TOKEN);

  // Regular service injection
  private userService = inject(User);

  logs: string[] = [];

  ngOnInit() {
    this.logs.push(`Injected ${this.loggers.length} loggers via multi:true provider`);
  }

  testLoggers() {
    const message = 'Testing DI with useFactory and multi:true';

    // All registered loggers will log the message
    this.loggers.forEach((logger: SimpleLogger, index: number) => {
      logger.log(`Logger ${index + 1}: ${message}`);
    });

    this.logs.push(`Called ${this.loggers.length} loggers at ${new Date().toLocaleTimeString()}`);
  }

  getUserCount() {
    const users = this.userService.getUsers();
    this.logs.push(`User service returned ${users.length} users`);
  }
}
