
// import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
// import * as Highcharts from 'highcharts';
// import { HighchartsChartModule } from 'highcharts-angular';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-property-chart',
//   standalone: true,
//   imports: [HighchartsChartModule,CommonModule],
//   templateUrl: './property-chart.component.html',
//   styleUrls: ['./property-chart.component.css']
// })
// export class PropertyChartComponent implements OnChanges {
//   @Input() properties: any[] = [];

//   Highcharts: typeof Highcharts = Highcharts;
//   chartOptions: Highcharts.Options = {};
//  totalProperties: number = 0;
//   ngOnChanges(changes: SimpleChanges): void {
//     if (changes['properties']) {
//       this.updateChart();
//     }
//   }

//   updateChart(): void {
//     const locationCount: { [key: string]: number } = {};

//     this.properties.forEach(p => {
//       const loc = p.location;
//       locationCount[loc] = (locationCount[loc] || 0) + 1;
//     });

//     const locations = Object.keys(locationCount);
//     const counts = Object.values(locationCount);
//  this.totalProperties = counts.reduce((sum, val) => sum + val, 0);
//     this.chartOptions = {
//       chart: {
//         type: 'area',
//         height: 400
//       },
//       title: {
//         text: 'Location-wise Property Distribution (Area Chart)'
//       },
//       xAxis: {
//         categories: locations,
//         title: {
//           text: 'Location'
//         }
//       },
//       yAxis: {
//         title: {
//           text: 'Number of Properties'
//         }
//       },
//       tooltip: {
//         pointFormat: '{series.name}: <b>{point.y}</b>'
//       },
//       plotOptions: {
//         area: {
//           fillOpacity: 0.5,
//           marker: {
//             enabled: true,
//             radius: 4
//           }
//         }
//       },
//       series: [{
//         name: 'Properties',
//         type: 'area',
//         data: counts
//       }]
//     };
//   }
// }

import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-property-chart',
  standalone: true,
  imports: [HighchartsChartModule, CommonModule, FormsModule],
  templateUrl: './property-chart.component.html',
  styleUrls: ['./property-chart.component.css']
})
export class PropertyChartComponent implements OnChanges {
  @Input() properties: any[] = [];
  @Input() propertyTitle: string = '';


  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};
  totalProperties: number = 0;

  selectedLocation: string = 'All';
  locations: string[] = [];
  filteredProperties: any[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['properties']) {
      this.generateLocationList();
      this.applyFilter();
    }
  }

  generateLocationList(): void {
    const locSet = new Set(this.properties.map(p => p.location));
    this.locations = Array.from(locSet);
    this.locations.sort();
  }


  applyFilter(): void {
  console.log('Selected Location:', this.selectedLocation);

  this.filteredProperties = this.selectedLocation === 'All'
    ? this.properties
    : this.properties.filter(p => p.location === this.selectedLocation);

  console.log('Filtered Properties:', this.filteredProperties);

  this.updateChart();
}


  updateChart(): void {
  const locationCount: { [key: string]: number } = {};

  this.filteredProperties.forEach(p => {
    const loc = p.location;
    locationCount[loc] = (locationCount[loc] || 0) + 1;
  });

  const locations = Object.keys(locationCount);
  const counts = Object.values(locationCount);

  this.totalProperties = counts.reduce((sum, val) => sum + val, 0);

  this.chartOptions = {
    chart: {
      type: 'area',
      height: 400
    },
    title: {
      text: 'Location-wise Property Distribution (Area Chart)'
    },
    xAxis: {
      categories: locations,
      title: { text: 'Location' }
    },
    yAxis: {
      title: { text: 'Number of Properties' }
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.y}</b>'
    },
    plotOptions: {
      area: {
        fillOpacity: 0.5,
        marker: { enabled: true, radius: 4 }
      }
    },
    series: [{
      name: 'Properties',
      type: 'area',
      data: counts
    }]
  };
}

}
