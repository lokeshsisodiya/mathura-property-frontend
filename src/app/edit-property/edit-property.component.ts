// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-edit-property',
//   imports: [],
//   templateUrl: './edit-property.component.html',
//   styleUrl: './edit-property.component.css'
// })
// export class EditPropertyComponent {

// }
// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { EnquiryService } from '../enquiry.service';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-edit-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-property.component.html',
  styleUrls: ['./edit-property.component.css']
})
export class EditPropertyComponent implements OnInit {
  propertyForm!: FormGroup;
  propertyId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private enquiryService: EnquiryService
  ) {}

  ngOnInit(): void {
    // 🟢 Step 1: Form initialize
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      location: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(10000)]],
      image: [''],
      futurePrice: this.fb.array([]) // initially empty
    });

    // 🟢 Step 2: Get ID from URL
    this.propertyId = this.route.snapshot.paramMap.get('id')!;

    // 🟢 Step 3: Load Property
    if (this.propertyId) {
      this.loadProperty();
    }
  }

  get futurePrice(): FormArray {
    return this.propertyForm.get('futurePrice') as FormArray;
  }

  createFuturePriceGroup(year = '', value = ''): FormGroup {
    return this.fb.group({
      year: [year, Validators.required],
      value: [value, Validators.required]
    });
  }

  loadProperty() {
    this.enquiryService.getPropertyById(this.propertyId).subscribe((res: any) => {
      this.propertyForm.patchValue({
        title: res.title,
        location: res.location,
        price: res.price,
        image: res.image
      });

      if (res.futurePrice && Array.isArray(res.futurePrice)) {
        const futurePrices = res.futurePrice.map((p: any) =>
          this.createFuturePriceGroup(p.year, p.value)
        );
        this.propertyForm.setControl('futurePrice', this.fb.array(futurePrices));
      }
    });
  }

  addFuturePrice() {
    this.futurePrice.push(this.createFuturePriceGroup());
  }

  removeFuturePrice(index: number) {
    this.futurePrice.removeAt(index);
  }

  onSubmit() {
    if (this.propertyForm.invalid) {
      this.propertyForm.markAllAsTouched();
      return;
    }

    this.enquiryService.updateProperty(this.propertyId, this.propertyForm.value).subscribe({
      next: () => {
        alert('Property updated successfully!');
        this.router.navigate(['/properties']); // Or any route where you want to redirect
      },
      error: err => {
        console.error('Update failed:', err);
      }
    });
  }
}
