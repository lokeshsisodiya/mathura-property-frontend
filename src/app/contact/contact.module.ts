import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { ContactComponent } from './contact.component';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';

const routes: Routes = [
  // { path: '', component: ContactComponent }
  // RouterModule.forChild([{ path: '', component: ContactComponent }])
];
@NgModule({
  declarations: [],

   imports: [CommonModule, ReactiveFormsModule, FormsModule]
})
export class ContactModule { }
