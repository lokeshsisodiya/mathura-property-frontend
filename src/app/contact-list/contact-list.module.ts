import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactListComponent } from './contact-list.component';
import { RouterModule,Routes } from '@angular/router';
import { AuthGuard } from '../auth.guard';
import { ContactListRoutingModule } from './contact-list-routing.module';
import { NgChartsModule } from 'ng2-charts';
import { HeaderComponent } from '../header/header.component';
import { SharedModule } from '../shared/shared.module';
// import { BannerCarouselComponent } from '../banner-carousel/banner-carousel.component';
const routes: Routes = [
 
  {
  path: 'contact-list',
  component: ContactListComponent,
  canActivate: [AuthGuard]
}

];
@NgModule({
  declarations: [ContactListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ContactListRoutingModule,
    NgChartsModule,
    SharedModule,
    HeaderComponent
  ],
  exports: [ContactListComponent] 
})
export class ContactListModule { }
