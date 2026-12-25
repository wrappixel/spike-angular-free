import { Component } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import { MaterialModule } from 'src/app/material.module';
import { MatButtonModule } from '@angular/material/button';
import { ApexOptions, ChartComponent } from 'ng-apexcharts';

interface month {
  value: string;
  viewValue: string;
}

export type profitExpanceChart = Required<
  Pick<
    ApexOptions,
    | 'series'
    | 'chart'
    | 'dataLabels'
    | 'legend'
    | 'xaxis'
    | 'grid'
    | 'stroke'
    | 'tooltip'
    | 'plotOptions'
    | 'responsive'
  >
>;

@Component({
  selector: 'app-profit-expenses',
  imports: [MaterialModule, TablerIconComponent, MatButtonModule, ChartComponent],
  templateUrl: './profit-expenses.component.html',
})
export class AppProfitExpensesComponent {
  months: month[] = [
    { value: 'mar', viewValue: 'Sep 2025' },
    { value: 'apr', viewValue: 'Oct 2025' },
    { value: 'june', viewValue: 'Nov 2025' },
  ];

  readonly profitExpanceChart: profitExpanceChart = {
    series: [
      {
        name: 'Eanings this month',
        data: [9, 5, 3, 7, 5, 10, 3],
        color: '#0085db',
      },
      {
        name: 'Expense this month',
        data: [6, 3, 9, 5, 4, 6, 4],
        color: '#fb977d',
      },
    ],

    grid: {
      borderColor: 'rgba(0,0,0,0.1)',
      strokeDashArray: 3,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '30%',
        borderRadius: 4,
      },
    },
    chart: {
      type: 'bar',
      height: 390,
      offsetY: 10,
      foreColor: '#adb0bb',
      fontFamily: 'inherit',
      toolbar: { show: false },
    },
    dataLabels: { enabled: false },
    legend: { show: false },
    xaxis: {
      type: 'category',
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      axisTicks: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      labels: {
        style: { cssClass: 'grey--text lighten-2--text fill-color' },
      },
    },
    stroke: {
      show: true,
      width: 5,
      colors: ['transparent'],
    },
    tooltip: { theme: 'light' },

    responsive: [
      {
        breakpoint: 600,
        options: {
          plotOptions: {
            bar: {
              borderRadius: 3,
            },
          },
        },
      },
    ],
  };
}
