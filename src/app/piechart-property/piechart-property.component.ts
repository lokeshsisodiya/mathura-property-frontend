// import { Component } from '@angular/core';
import { Component, Input,OnInit} from '@angular/core';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-piechart-property',
  imports: [HighchartsChartModule, CommonModule, FormsModule],
  templateUrl: './piechart-property.component.html',
  styleUrl: './piechart-property.component.css'
})
export class PiechartPropertyComponent implements OnInit {
 Highcharts: typeof Highcharts = Highcharts;
  chartOptions: Highcharts.Options = {};
  totalEnquiries: number = 0;

  constructor(private enquiryService: EnquiryService) {}

  ngOnInit(): void {
    this.enquiryService.getEnquiryStatsByDate().subscribe(data => {
      const pieData = data.map(item => ({
        name: item._id,  // Date
        y: item.count
      }));

      this.totalEnquiries = pieData.reduce((sum, item) => sum + item.y, 0);

      this.chartOptions = {
        chart: {
          type: 'pie',
          height: 400
        },
        title: {
          text: 'Enquiries by Date (Pie Chart)'
        },
        tooltip: {
          pointFormat: '<b>{point.name}</b>: {point.y}'
        },
        plotOptions: {
          pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
              enabled: true,
              format: '<b>{point.name}</b>: {point.y}'
            }
          }
        },
        series: [{
          name: 'Enquiries',
          type: 'pie',
          data: pieData
        }]
      };
    });
  }
  get isPieChartDataAvailable(): boolean {
  const series = this.chartOptions.series as Highcharts.SeriesPieOptions[];
  return !!(series && series.length > 0 && Array.isArray(series[0].data) && series[0].data.length > 0);
}


}
