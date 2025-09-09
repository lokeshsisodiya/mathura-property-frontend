// import { NgModule } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { PropertyCardComponent } from '../property-card/property-card.component';
// import { ContactComponent } from '../contact/contact.component';
// import { HeaderComponent } from '../header/header.component';
// import { PropertyPriceChartComponent } from '../property-price-chart/property-price-chart.component';
// import { NgChartsModule } from 'ng2-charts';


// @NgModule({
//   declarations: [PropertyCardComponent],
//   imports: [
//     CommonModule,
//     NgChartsModule,
//     // ReactiveFormsModule,
//     FormsModule,
//     HeaderComponent,
//     PropertyPriceChartComponent
//   ],
//   exports: [
//     PropertyCardComponent,
//     CommonModule,
//     FormsModule,
//     HeaderComponent
//     // ContactComponen
//     // ReactiveFormsModule
//   ]
// })
// export class SharedModule { }

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { ContactComponent } from '../contact/contact.component';
import { HeaderComponent } from '../header/header.component';
import { PropertyPriceChartComponent } from '../property-price-chart/property-price-chart.component';
import { NgChartsModule } from 'ng2-charts';
import { RouterModule } from '@angular/router';
@NgModule({
  declarations: [
    PropertyCardComponent,
    PropertyPriceChartComponent
  ],
  imports: [
    CommonModule,
    NgChartsModule,
    FormsModule,
    HeaderComponent,
    RouterModule,

  ],
  exports: [
    PropertyCardComponent,
    PropertyPriceChartComponent,
    CommonModule,
    FormsModule,
    HeaderComponent
  ]
})
export class SharedModule {}
