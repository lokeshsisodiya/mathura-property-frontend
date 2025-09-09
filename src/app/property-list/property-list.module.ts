import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyListComponent } from './property-list.component';
// import { RouterModule, Routes } from '@angular/router';
import { Router, RouterModule, Routes} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
// import { SiderComponent } from '../sider/sider.component';
import { ContactComponent } from '../contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from '../header/header.component';
import { BannerCarouselComponent } from '../banner-carousel/banner-carousel.component';
import { PropertyListRoutingModule } from './property-list-routing.module';
// import { BannerCarouselComponent } from '../banner-carousel/banner-carousel.component';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { Route } from '@angular/router';
import { PropertyChartComponent } from '../property-chart/property-chart.component';
// import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
@NgModule({
  declarations: [PropertyListComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
PropertyChartComponent,
    ReactiveFormsModule,
    BannerCarouselComponent,
    PropertyListRoutingModule,
    SharedModule,
    FooterComponent
  ],
  exports: [PropertyListComponent,HeaderComponent,BannerCarouselComponent] 
})
export class PropertyListModule { }
