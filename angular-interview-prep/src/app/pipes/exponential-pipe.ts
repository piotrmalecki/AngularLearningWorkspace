import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'exponential',
  standalone: true,
  pure: true  // Default: pure pipe (cached based on input)
})
export class ExponentialPipe implements PipeTransform {
  transform(value: number, exponent: number = 2): number {
    console.log(`ExponentialPipe calculating ${value}^${exponent}`);
    return Math.pow(value, exponent);
  }
}
