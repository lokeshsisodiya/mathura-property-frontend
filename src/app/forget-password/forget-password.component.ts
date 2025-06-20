import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forget-password',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css'
})
export class ForgetPasswordComponent {
form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  sendResetLink() {
    if (this.form.valid) {
      this.http.post('http://localhost:5000/api/users/forgot-password', this.form.value)
        .subscribe({
          next: res => Swal.fire('Success', 'Reset link sent to your email', 'success'),
          error: err => Swal.fire('Error', err.error.message, 'error')
        });
    }
  }
}
