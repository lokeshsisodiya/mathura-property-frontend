import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EnquiryService } from '../enquiry.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SidebarService } from '../sidebar.service';
@Component({
  selector: 'app-contact',
  standalone: false,
  // imports:[CommonModule,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm: FormGroup;
  isSidebarOpen: boolean = false;
  constructor(private fb: FormBuilder, private enquiryService: EnquiryService,private sidebarService: SidebarService) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.enquiryService.sendContactMessage(this.contactForm.value).subscribe({
        next: (res) => {
          Swal.fire('Success', 'send succsesfully', 'success');
          this.contactForm.reset();
        },
        error: (err) => {
          console.error('Error:', err);
          Swal.fire('Error', 'message not send', 'error');
        }
      });
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
    toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

      ngOnInit(): void {
       this.sidebarService.sidebarStatus$.subscribe(status => {
      this.isSidebarOpen = status;
    });
  }
}

