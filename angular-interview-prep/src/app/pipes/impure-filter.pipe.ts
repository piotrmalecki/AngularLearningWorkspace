import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impureFilter',
  standalone: true,
  pure: false  // Impure pipe: runs on every change detection
})
export class ImpureFilterPipe implements PipeTransform {
  transform(items: any[], searchText: string): any[] {
    console.log('ImpureFilterPipe called (runs every CD cycle)');

    if (!items || !searchText) {
      return items;
    }

    searchText = searchText.toLowerCase();
    return items.filter(item =>
      item.name.toLowerCase().includes(searchText)
    );
  }
}
