import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toman',
  standalone: true,
})
export class TomanPipe implements PipeTransform {
  transform(value: number | null | undefined, showUnit = true): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return showUnit ? '۰ تومان' : '۰';
    }
    const formatted = new Intl.NumberFormat('fa-IR').format(Math.round(value));
    return showUnit ? `${formatted} تومان` : formatted;
  }
}
