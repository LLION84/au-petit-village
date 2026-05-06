import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByName',
  standalone: true,
})
export class FilterByNamePipe implements PipeTransform {
  transform(products: any[], name: string): any[] {
    if (!products) return [];
    if (!name) return products;
    return products.filter((p) =>
      p.name.toLowerCase().includes(name.toLowerCase()),
    );
  }
}
