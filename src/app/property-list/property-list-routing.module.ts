import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PropertyListComponent } from './property-list.component';

const routes: Routes = [
  {
    path: 'property', 
    component: PropertyListComponent
  }
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),

  ]
})
export class PropertyListRoutingModule { }
