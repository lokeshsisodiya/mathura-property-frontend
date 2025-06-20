import { createComponent, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { PropertyListComponent } from './property-list/property-list.component';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { CreatePropertyComponent } from './create-property/create-property.component';
import { AuthGuard } from './auth.guard';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { SiderComponent } from './sider/sider.component';
import { ContactListComponent } from './contact-list/contact-list.component';
import { AppComponent } from './app.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { NavbarComponent } from './navbar/navbar.component';
import { DeletePropertyComponent } from './delete-property/delete-property.component';
import { EnquiryBarChartComponent } from './enquiry-bar-chart/enquiry-bar-chart.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { PiechartPropertyComponent } from './piechart-property/piechart-property.component';
const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
   { path: 'pie', component: PiechartPropertyComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'enquries1', component: EnquiryBarChartComponent },
  { path: 'delete', component: DeletePropertyComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'forgot-password', component: ForgetPasswordComponent },
  { path: 'reset-password/:token', component: ResetPasswordComponent },

  // Protected routes 
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  // { path: 'property', component: PropertyListComponent, canActivate: [AuthGuard] },
  {
  path: 'contact-list',
  loadChildren: () => import('./contact-list/contact-list.module').then(m => m.ContactListModule),
  canActivate: [AuthGuard]
},
  { path: 'create', component: CreatePropertyComponent, canActivate: [AuthGuard] },
  { path: 'navbar', component: NavbarComponent, canActivate: [AuthGuard] },
  { path: 'sider', component: SiderComponent, canActivate: [AuthGuard] },
  { path: 'contact', component: ContactListComponent, canActivate: [AuthGuard] },

  {
    path: 'contact-list',
    loadChildren: () => import('./contact-list/contact-list.module').then(m => m.ContactListModule),
    canActivate: [AuthGuard]
  },
  // {
  //   path: 'properties',
  //   loadChildren: () =>
  //     import('./property-list/property-list.module').then(m => m.PropertyListModule),
  //   canActivate: [AuthGuard]
  // }\

    {
    path: 'properties',
    loadChildren: () =>
      import('./property-list/property-list.module').then(m => m.PropertyListModule),
    canActivate: [AuthGuard]
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
