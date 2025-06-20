// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dashboard',
//   imports: [],
//   templateUrl: './dashboard.component.html',
//   styleUrl: './dashboard.component.css'
// })
// export class DashboardComponent {

// }

import { Component, OnInit } from '@angular/core';
import { ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  summaryCards = [
    { title: 'Total Crops', value: 216, color: '#cce5ff' },
    { title: 'Total Varieties', value: 8338, color: '#d4edda' },
    { title: 'Indenters', value: 43, color: '#fff3cd' },
    { title: 'Project Coordinators', value: 23, color: '#f8d7da' },
    { title: 'BSPCs', value: 359, color: '#d1ecf1' },
    { title: 'SPPs', value: 393, color: '#ffeeba' },
    { title: 'Seed Testing Labs', value: 386, color: '#e2e3e5' },
    { title: 'Data As On', value: '07-06-2025', color: '#f1f1f1' }
  ];

  indentStats = [
    { title: 'Indented Crops', value: 239, color: '#F0F0FF' },
    { title: 'Indented Varieties', value: 32, color: '#E5F7F6' },
    { title: 'Indented Quantity', value: 43, color: '#FFE0E0' },
    { title: 'Produced Quantity', value: 6753, color: '#E0F7FF' },
    { title: 'Allocated Quantity', value: 43, color: '#F5F0FF' },
    { title: 'Lifted Quantity', value: 6615, color: '#E8E0FF' }
  ];

  pieCharts = [
    {
      title: 'Freezed Indent',
      labels: ['Pending', 'Completed'],
      data: [70, 30],
      options: { responsive: true }
    },
    {
      title: 'Assigned To PI/PC',
      labels: ['Pending', 'Completed'],
      data: [40, 60],
      options: { responsive: true }
    },
    {
      title: 'Production',
      labels: ['Pending', 'Completed'],
      data: [35, 65],
      options: { responsive: true }
    },
    {
      title: 'Allocation',
      labels: ['Pending', 'Completed'],
      data: [45, 55],
      options: { responsive: true }
    },
    {
      title: 'Lifting',
      labels: ['Pending', 'Completed'],
      data: [20, 80],
      options: { responsive: true }
    }
  ];

  barCharts = [
    {
      title: 'Crop wise total indents and liftings',
      labels: ['Soyabean (Bihar)', 'Groundnut', 'Paddy (Ethar)', 'Green Gram', 'Soyabean'],
      data: {
        labels: ['Soyabean', 'Groundnut', 'Paddy', 'Mung', 'Soyabean'],
        datasets: [
          { label: 'Indent Quantity', data: [4000, 3800, 3000, 3500, 3900], backgroundColor: '#6C5CE7' },
          { label: 'Produced Quantity', data: [3200, 3300, 2800, 3000, 3400], backgroundColor: '#00CEC9' },
          { label: 'Allocated Quantity', data: [2700, 2800, 2600, 2800, 2900], backgroundColor: '#0984E3' },
          { label: 'Lifted Quantity', data: [2500, 2600, 2400, 2700, 2750], backgroundColor: '#FF7675' }
        ]
      },
      options: { responsive: true },
      cropList: ['All'],
      selectedCrop: 'All'
    }
  ];

  ngOnInit(): void {}
}

