import { InjectionToken, Provider } from '@angular/core';

export interface SimpleLogger {
  log(message: string): void;
}

export const LOGGER_TOKEN = new InjectionToken<SimpleLogger[]>('LOGGER_TOKEN');

export const consoleLogger: SimpleLogger = {
  log(message: string) {
    console.log('[ConsoleLogger]', message);
  }
};

export function fileLoggerFactory(): SimpleLogger {
  return {
    log(message: string) {
      // for demo we still use console but prefix differently
      console.log('[FileLogger]', message);
    }
  };
}

export const loggerProviderA: Provider = {
  provide: LOGGER_TOKEN,
  useValue: consoleLogger,
  multi: true,
};

export const loggerProviderB: Provider = {
  provide: LOGGER_TOKEN,
  useFactory: fileLoggerFactory,
  multi: true,
};

export default LOGGER_TOKEN;
