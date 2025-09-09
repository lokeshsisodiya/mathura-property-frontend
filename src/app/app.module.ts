import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HighchartsChartModule } from 'highcharts-angular';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { BannerCarouselComponent } from './banner-carousel/banner-carousel.component';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
// import { PropertyCardComponent } from './property-card/property-card.component';
// import { PropertyListComponent } from './property-list/property-list.component';
import { SearchFilterComponent } from './search-filter/search-filter.component';
import { ThemeToggleComponent } from './theme-toggle/theme-toggle.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
// import { ContactComponent } from './contact/contact.component';
// import { ContactListComponent } from './contact-list/contact-list.component';
import { CreatePropertyComponent } from './create-property/create-property.component';
// import { PropertyListModule } from './property-list/property-list.module';
import { ContactListModule } from './contact-list/contact-list.module';
import { ContactModule } from './contact/contact.module';
import { SiderModule } from './sider/sider.module';
import { PropertyListModule } from './property-list/property-list.module';

import { HeaderComponent } from './header/header.component';
import { SiderComponent } from './sider/sider.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
// import { ContactComponent } from './contact/contact.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { PropertyChartComponent } from './property-chart/property-chart.component';
import { DeletePropertyComponent } from './delete-property/delete-property.component';
import { EnquiryBarChartComponent } from './enquiry-bar-chart/enquiry-bar-chart.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { PiechartPropertyComponent } from './piechart-property/piechart-property.component';
import { NgChartsModule } from 'ng2-charts';
import { EmiCalculatorComponent } from './emi-calculator/emi-calculator.component';
import { EditPropertyComponent } from './edit-property/edit-property.component';
import { RouterModule } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
// import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    // PropertyCardComponent,
    // PropertyListComponent,
    SearchFilterComponent,
    ThemeToggleComponent,
    // ContactListComponent,
    CreatePropertyComponent,
    SiderComponent,
    HomeComponent,
    DeletePropertyComponent,
    EnquiryBarChartComponent,
    AdminDashboardComponent,
    EmiCalculatorComponent,
    AboutComponent,
    ContactComponent,
    
    
    // BannerCarouselComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    PropertyListModule,
    ContactListModule,
    // ContactModule,
    SiderModule,
    ResetPasswordComponent,
    HeaderComponent,
    NavbarComponent,
    ForgetPasswordComponent,
    HighchartsChartModule,
   PropertyChartComponent,
   PiechartPropertyComponent,
    NgChartsModule,
     EditPropertyComponent,
     RouterModule,
     FooterComponent,
     
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
