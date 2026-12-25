import { Component } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';
import { MatButtonModule } from '@angular/material/button';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';

export type productsalesChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'stroke'
    | 'fill'
    | 'tooltip'
  >
>;

@Component({
  selector: 'app-product-sales',
  imports: [MaterialModule, TablerIconComponent, MatButtonModule, ChartComponent],
  templateUrl: './product-sales.component.html',
})
export class AppProductSalesComponent {
  readonly productsalesChart: productsalesChart = {
    series: [
      {
        name: '',
        color: '#fb977d',
        data: [25, 66, 20, 40, 12, 58, 20],
      },
    ],

    chart: {
      type: 'area',
      fontFamily: "inherit",
      foreColor: '#adb0bb',
      toolbar: {
        show: false,
      },
      height: 60,
      sparkline: {
        enabled: true,
      },
      group: 'sparklines',
    },
    stroke: {
      curve: 'smooth',
      width: 2,
    },
    fill: {
      colors: ['#fb977d'],
      type: 'gradient',
      // ApexCharts applies these to both the colour and the gradient stop (0.6 * 0.6 = 0.36)
      gradient: {
        opacityFrom: 0.6,
        opacityTo: 0.45,
      },
    },
    tooltip: {
      theme: 'dark',
      x: {
        show: false,
      },
    },
  };
}
