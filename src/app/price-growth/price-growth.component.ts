// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-price-growth',
//   imports: [],
//   templateUrl: './price-growth.component.html',
//   styleUrl: './price-growth.component.css'
// })
// export class PriceGrowthComponent {

// }

// import { Component, OnInit } from '@angular/core';
// import { EnquiryService } from '../enquiry.service';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { NgChartsModule } from 'ng2-charts';

// @Component({
//   selector: 'app-price-growth',
//   imports: [CommonModule,FormsModule,NgChartsModule],
//   templateUrl: './price-growth.component.html',
//   styleUrls: ['./price-growth.component.css']
// })
// export class PriceGrowthComponent implements OnInit {
//   locations = ['Noida', 'Delhi'];
//   propertyTypes = ['Flat', 'Plot'];

//   selectedLocation = 'Noida';
//   selectedType = 'Flat';

//   chartLabels: string[] = [];
//   chartData: any[] = [];
//   chartOptions = { responsive: true };

//   constructor(private enquiryService: EnquiryService) {}

//   ngOnInit(): void {
//     this.loadGrowthData();
//   }

//   loadGrowthData(): void {
//     this.enquiryService.getPriceGrowth(this.selectedLocation, this.selectedType)
//       .subscribe(res => {
//         this.chartLabels = res.labels;
//         this.chartData = [
//           { data: res.data, label: `${this.selectedLocation} Price ₹/sq.ft` }
//         ];
//       });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartData } from 'chart.js';
import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-price-growth',
  standalone: true,
  imports: [CommonModule, FormsModule, NgChartsModule],
  templateUrl: './price-growth.component.html',
  styleUrls: ['./price-growth.component.css']
})
export class PriceGrowthComponent implements OnInit {
  chartData: ChartData<'bar'> = {
  labels: [],
  datasets: []
};
  locations = ['Noida', 'Delhi'];
  propertyTypes = ['Flat', 'Plot'];

  selectedLocation = 'Noida';
  selectedType = 'Flat';

  // chartData: ChartData<'bar'> = {
  //   labels: [],
  //   datasets: []
  // };

  chartOptions = { responsive: true };

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit(): void {
    this.loadGrowthData();
  }

  loadGrowthData(): void {
    this.enquiryService.getPriceGrowth(this.selectedLocation, this.selectedType)
      .subscribe(res => {
        this.chartData = {
          labels: res.labels,
          datasets: [
            {
              label: `${this.selectedLocation} Price ₹/sq.ft`,
              data: res.data
            }
          ]
        };
      });
  }
}
