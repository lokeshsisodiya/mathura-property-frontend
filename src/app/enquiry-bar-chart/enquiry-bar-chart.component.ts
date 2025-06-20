
import { Component, OnInit } from '@angular/core';
import { EnquiryService } from '../enquiry.service';
import * as Highcharts from 'highcharts';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
 selector: 'app-enquiry-bar-chart',
 standalone:false,
  templateUrl: './enquiry-bar-chart.component.html',
  styleUrl: './enquiry-bar-chart.component.css'
})
export class EnquiryBarChartComponent implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};
totalEnquiries: number = 0;
  constructor(private enquiryService: EnquiryService) {}
  

  ngOnInit(): void {

        this.enquiryService.getEnquiryStatsByDate().subscribe(data => {
      console.log('Stats:', data);
      const dates = data.map(item => item._id);
      const counts = data.map(item => item.count);
      this.totalEnquiries = counts.reduce((acc, val) => acc + val, 0);
      this.chartOptions = {
        chart: {
          type: 'column'
        },
        title: {
          text: 'Enquiries by Date'
        },
        xAxis: {
          categories: dates,
          title: { text: 'Date' }
        },
        yAxis: {
          title: { text: 'Number of Enquiries' }
        },
        series: [{
          name: 'Enquiries',
          type: 'column',
          data: counts
        }]
      };
    });
  }
}




