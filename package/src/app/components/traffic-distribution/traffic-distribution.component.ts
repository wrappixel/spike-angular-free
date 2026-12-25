import { Component } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';
import { MatButtonModule } from '@angular/material/button';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';

export type trafficdistributionChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'labels'
    | 'chart'
    | 'colors'
    | 'plotOptions'
    | 'stroke'
    | 'dataLabels'
    | 'legend'
    | 'responsive'
    | 'tooltip'
  >
>;

@Component({
  selector: 'app-traffic-distribution',
  imports: [MaterialModule, TablerIconComponent, MatButtonModule, ChartComponent],
  templateUrl: './traffic-distribution.component.html',
})
export class AppTrafficDistributionComponent {
  readonly trafficdistributionChart: trafficdistributionChart = {
    series: [5368, 3500, 4106],
    labels: ['5368', 'Refferal Traffic', 'Oragnic Traffic'],
    chart: {
      type: 'donut',
      fontFamily: "inherit",
      foreColor: '#adb0bb',
      toolbar: {
        show: false,
      },
      height: 96,
    },
    colors: ['#e7ecf0', '#fb977d', '#0085db'],
    plotOptions: {
      pie: {
        donut: {
          size: '80%',
          background: 'none',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '12px',
              color: undefined,
              offsetY: 5,
            },
            value: {
              show: false,
              color: '#98aab4',
            },
          },
        },
      },
    },
    stroke: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    responsive: [
      {
        breakpoint: 991,
        options: {
          chart: {
            width: 120,
          },
        },
      },
    ],
    tooltip: {
      enabled: false,
    },
  };
}
