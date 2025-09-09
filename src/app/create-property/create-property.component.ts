// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
// import { EnquiryService } from '../enquiry.service';

// @Component({
//   selector: 'app-create-property',
//   standalone: false,
//   templateUrl: './create-property.component.html',
//   styleUrls: ['./create-property.component.css']
// })
// export class CreatePropertyComponent implements OnInit {
//   propertyForm!: FormGroup;
//   selectedImage: File | null = null;
//   imagePreview: string | null = null;
//   imageError: string = '';

//   constructor(
//     private fb: FormBuilder,
//     private enquiryService: EnquiryService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.propertyForm = this.fb.group({
//       title: ['', Validators.required],
//       location: ['', Validators.required],
//       price: [null, [Validators.required, Validators.min(10000)]],
//       image: ['']  
//     });
//   }

//   onImageSelected(event: any) {
//     const file = event.target.files[0];
//     if (file) {
//       if (!file.type.startsWith('image/')) {
//         this.imageError = 'only image files can upload';
//         this.selectedImage = null;
//         this.imagePreview = null;
//       } else {
//         this.imageError = '';
//         this.selectedImage = file;

//         const reader = new FileReader();
//         reader.onload = () => {
//           this.imagePreview = reader.result as string;
//         };
//         reader.readAsDataURL(file);
//       }
//     }
//   }

//   onSubmit() {
//     if (!this.propertyForm.valid && !this.selectedImage) {
//       this.propertyForm.markAllAsTouched();
//       alert("please select image or upload image");
//       this.imageError = 'please select image or upload image';
//       return;
//     }

//     const formData: any = {
//       title: this.propertyForm.value.title,
//       location: this.propertyForm.value.location,
//       price: Number(this.propertyForm.value.price)
//     };


//     if (this.selectedImage) {
//       formData.image = this.selectedImage.name;
//     } else {
//       formData.image = this.propertyForm.value.image;
//     }

//     this.enquiryService.createProperty(formData).subscribe({
//       next: (res) => {
//         console.log('Property created successfully:', res);
//         this.router.navigate(['/properties']);
//       },
//       error: (err) => {
//         console.error('Failed to create property:', err);
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-create-property',
  standalone: false,
  templateUrl: './create-property.component.html',
  styleUrls: ['./create-property.component.css']
})
export class CreatePropertyComponent implements OnInit {
  propertyForm!: FormGroup;
  selectedImage: File | null = null;
  imagePreview: string | null = null;
  imageError: string = '';

  constructor(
    private fb: FormBuilder,
    private enquiryService: EnquiryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      location: ['', Validators.required],
      price: [null, [Validators.required, Validators.min(10000)]],
      image: [''],
      futurePrice: this.fb.array([this.createFuturePriceGroup()])
    });
  }

  get futurePrice(): FormArray {
    return this.propertyForm.get('futurePrice') as FormArray;
  }

  createFuturePriceGroup(): FormGroup {
    return this.fb.group({
      year: ['', Validators.required],
      value: [null, Validators.required]
    });
  }

  addFuturePrice() {
    this.futurePrice.push(this.createFuturePriceGroup());
  }

  removeFuturePrice(index: number) {
    this.futurePrice.removeAt(index);
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        this.imageError = 'Only image files can be uploaded';
        this.selectedImage = null;
        this.imagePreview = null;
      } else {
        this.imageError = '';
        this.selectedImage = file;
        const reader = new FileReader();
        reader.onload = () => {
          this.imagePreview = reader.result as string;
        };
        reader.readAsDataURL(file);
      }
    }
  }

  onSubmit() {
    if (!this.propertyForm.valid || (!this.selectedImage && !this.propertyForm.value.image)) {
      this.propertyForm.markAllAsTouched();
      this.imageError = 'Please provide either image URL or upload a file';
      return;
    }

    const formData: any = {
      title: this.propertyForm.value.title,
      location: this.propertyForm.value.location,
      price: Number(this.propertyForm.value.price),
      futurePrice: this.propertyForm.value.futurePrice
    };

    formData.image = this.selectedImage
      ? this.selectedImage.name
      : this.propertyForm.value.image;

    this.enquiryService.createProperty(formData).subscribe({
      next: (res) => {
        console.log('Property created:', res);
        this.router.navigate(['/properties']);
      },
      error: (err) => {
        console.error('Error creating property:', err);
      }
    });
  }
}
