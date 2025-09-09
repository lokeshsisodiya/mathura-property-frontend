import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';



import { EnquiryService } from '../enquiry.service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  signupForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private enquiryService: EnquiryService ,
     private http: HttpClient,
     private router: Router
  ) {
    this.signupForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      role: ['user'],
    }, { validator: this.passwordMatchValidator });
  }

 
  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

onSubmit() {
  this.submitted = true;

  if (this.signupForm.invalid) {
    alert('Please fill all required fields correctly');
    return;
  }

  const { confirmPassword, ...signupData } = this.signupForm.value;

  this.enquiryService.signupUser(signupData).subscribe({
    next: (res) => {
      console.log('Signup response:', res);
      alert('Signup successful!');
      this.signupForm.reset();
      this.submitted = false;
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.error('Signup error:', err);
      alert('Signup failed. Try again.');
    }
  });
}

  get f() {
    return this.signupForm.controls;
  }
  //   signupUser(userData: any): Observable<any> {
  //   return this.http.post('http://localhost:5000/api/auth/signup', userData);
  // }
}

