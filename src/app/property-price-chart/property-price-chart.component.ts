// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-property-price-chart',
//   imports: [],
//   templateUrl: './property-price-chart.component.html',
//   styleUrl: './property-price-chart.component.css'
// })
// export class PropertyPriceChartComponent {

// }
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-property-price-chart',
  standalone:false,
  templateUrl: './property-price-chart.component.html',
  styleUrls: ['./property-price-chart.component.css']
})
export class PropertyPriceChartComponent implements OnChanges {

  // 🔹 Inputs from parent
  @Input() priceHistory: { year: number, value: number }[] = [];
  @Input() propertyTitle: string = '';

  // 🔹 Bar chart data
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Predicted Price',
        backgroundColor: '#0d6efd'
      }
    ]
  };

  // 🔹 Chart options
  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      x: {},
      y: {
        beginAtZero: true
      }
    }
  };

  // 🔄 React to input change
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['priceHistory'] && this.priceHistory?.length) {
      console.log("📊 Chart received data:", this.priceHistory);
      this.updateChart();
    }
  }

  // 🔁 Update chart when data changes
  private updateChart() {
    this.barChartData.labels = this.priceHistory.map(p => p.year.toString());
    this.barChartData.datasets[0].data = this.priceHistory.map(p => p.value);
    
    // 🔁 Important: force update chart
    this.barChartData = { ...this.barChartData };
  }
}
