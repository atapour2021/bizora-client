import { Injectable } from '@angular/core';
import * as Highcharts from 'highcharts';

/**
 * Shared Highcharts preparation service.
 * Provides default RTL/Persian-friendly chart options for upcoming analytics & dashboard modules.
 */
@Injectable({ providedIn: 'root' })
export class HighchartsService {
  readonly engine = Highcharts;

  getBaseOptions(): Highcharts.Options {
    return {
      chart: {
        style: {
          fontFamily: 'Vazirmatn, system-ui, sans-serif',
        },
        backgroundColor: 'transparent',
      },
      credits: {
        enabled: false,
      },
      title: {
        text: undefined,
      },
      legend: {
        rtl: true,
      },
      tooltip: {
        useHTML: true,
      },
    };
  }
}
