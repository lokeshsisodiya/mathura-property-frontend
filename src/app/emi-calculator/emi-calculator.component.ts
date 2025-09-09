import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { SidebarService } from '../sidebar.service';
@Component({
  selector: 'app-emi-calculator',
  standalone:false,
  templateUrl: './emi-calculator.component.html',
  // imports:[CommonModule,ReactiveFormsModule,SharedModule],
  styleUrls: ['./emi-calculator.component.css']
})
export class EmiCalculatorComponent {
  emiForm: FormGroup;
  emi: number = 0;
  totalInterest: number = 0;
  totalPayment: number = 0;

  constructor(private fb: FormBuilder, private sidebarService: SidebarService) {
    this.emiForm = this.fb.group({
      loanAmount: [null, [Validators.required, Validators.min(1)]],
      interestRate: [null, [Validators.required, Validators.min(0.1)]],
      tenure: [null, [Validators.required, Validators.min(1)]]
    });
  }

  calculateEMI() {
    const P = this.emiForm.value.loanAmount;
    const annualRate = this.emiForm.value.interestRate;
    const N = this.emiForm.value.tenure;

    const R = annualRate / 12 / 100;

    const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    this.emi = parseFloat(emi.toFixed(2));

    this.totalPayment = parseFloat((this.emi * N).toFixed(2));
    this.totalInterest = parseFloat((this.totalPayment - P).toFixed(2));
  }
    // isSidebarOpen = false;

  // toggleSidebar() {
  //   this.isSidebarOpen = !this.isSidebarOpen;
  // }
  
  // toggleSidebar() {
  //   this.isSidebarOpen = !this.isSidebarOpen;
  // }

      // isSidebarOpen: boolean = false;

  // toggleSidebar() {
  //   this.isSidebarOpen = !this.isSidebarOpen;
  // }
     isSidebarOpen: boolean = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
    ngOnInit(): void {
       this.sidebarService.sidebarStatus$.subscribe(status => {
      this.isSidebarOpen = status;
    });
  }

}

