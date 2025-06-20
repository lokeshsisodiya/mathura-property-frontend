import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { ContactComponent } from '../contact/contact.component';
import { HeaderComponent } from '../header/header.component';


@NgModule({
  declarations: [PropertyCardComponent],
  imports: [
    CommonModule,
    // ReactiveFormsModule,
    FormsModule,
    HeaderComponent
  ],
  exports: [
    PropertyCardComponent,
    CommonModule,
    FormsModule,
    HeaderComponent
    // ContactComponen
    // ReactiveFormsModule
  ]
})
export class SharedModule { }
