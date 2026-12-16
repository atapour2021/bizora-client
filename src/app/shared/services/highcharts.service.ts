import { Injectable, inject } from '@angular/core';
import * as Highcharts from 'highcharts';
import { ThemeService } from '../../core/services/theme.service';

/**
 * Shared Highcharts service.
 * Provides RTL/Persian-friendly and light/dark theme-aware chart options.
 */
@Injectable({ providedIn: 'root' })
export class HighchartsService {
  readonly engine = Highcharts;
  private readonly themeService = inject(ThemeService);

  getBaseOptions(): Highcharts.Options {
    const isDark = this.themeService.isDark();
    const textPrimary = isDark ? '#f3f4f6' : '#111827';
    const textSecondary = isDark ? '#9ca3af' : '#6b7280';
    const gridLineColor = isDark ? '#272c40' : '#f0f1f5';
    const axisLineColor = isDark ? '#272c40' : '#e5e7eb';
    const tooltipBg = isDark ? '#181b28' : '#ffffff';
    const tooltipBorder = isDark ? '#272c40' : '#e5e7eb';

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
      xAxis: {
        lineColor: axisLineColor,
        tickColor: axisLineColor,
        labels: {
          style: { color: textSecondary },
        },
        title: {
          style: { color: textSecondary },
        },
      },
      yAxis: {
        gridLineColor,
        lineColor: axisLineColor,
        labels: {
          style: { color: textSecondary },
        },
        title: {
          text: undefined,
          style: { color: textSecondary },
        },
      },
      legend: {
        rtl: true,
        itemStyle: { color: textSecondary, fontWeight: '500' },
        itemHoverStyle: { color: textPrimary },
      },
      tooltip: {
        useHTML: true,
        backgroundColor: tooltipBg,
        borderColor: tooltipBorder,
        style: { color: textPrimary },
      },
      plotOptions: {
        pie: {
          dataLabels: {
            style: { color: textPrimary, textOutline: 'none' },
          },
        },
      },
    };
  }

  mergeOptions(options: Highcharts.Options): Highcharts.Options {
    const base = this.getBaseOptions();
    const baseX = base.xAxis as Highcharts.XAxisOptions;
    const baseY = base.yAxis as Highcharts.YAxisOptions;
    const optX = Array.isArray(options.xAxis) ? options.xAxis[0] : options.xAxis;
    const optY = Array.isArray(options.yAxis) ? options.yAxis[0] : options.yAxis;

    const optPieDataLabels = Array.isArray(options.plotOptions?.pie?.dataLabels)
      ? options.plotOptions?.pie?.dataLabels[0]
      : options.plotOptions?.pie?.dataLabels;
    const basePieDataLabels = base.plotOptions?.pie
      ?.dataLabels as Highcharts.SeriesPieDataLabelsOptionsObject;

    return {
      ...base,
      ...options,
      chart: { ...base.chart, ...options.chart },
      xAxis: {
        ...baseX,
        ...optX,
        labels: { ...baseX.labels, ...optX?.labels },
        title: { ...baseX.title, ...optX?.title },
      },
      yAxis: {
        ...baseY,
        ...optY,
        labels: { ...baseY.labels, ...optY?.labels },
        title: { ...baseY.title, ...optY?.title },
      },
      legend: { ...base.legend, ...options.legend },
      tooltip: { ...base.tooltip, ...options.tooltip },
      plotOptions: {
        ...base.plotOptions,
        ...options.plotOptions,
        pie: {
          ...base.plotOptions?.pie,
          ...options.plotOptions?.pie,
          dataLabels: {
            ...basePieDataLabels,
            ...optPieDataLabels,
          },
        },
      },
    };
  }
}
