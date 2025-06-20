
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EnquiryService } from '../enquiry.service';  
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  showPassword = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private enquiryService: EnquiryService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  logoutUser() {
  localStorage.removeItem('token');
  this.router.navigate(['/login']);
}

  // login.component.ts
loginUser() {
  // jab login successful ho
  localStorage.setItem('token', 'true'); // ya actual token
  this.router.navigate(['/home']);
}


  get f() {
    return this.loginForm.controls;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
  this.submitted = true;
  this.errorMessage = '';


  if (this.loginForm.invalid) {
    return;
  }


  const loginData = {
    email: this.loginForm.value.email,
    password: this.loginForm.value.password
  };

  
  console.log('Login Data:', loginData);


  this.enquiryService.login(loginData).subscribe({
    next: (res: any) => {
       console.log('Login Response:', res);
      console.log('Login Response:', res); 

      if (res.token) {
     
        localStorage.setItem('token', res.token);

 
        alert('Login successful!');
        this.router.navigate(['/home']);
      } else {
     
        this.errorMessage = res.message || 'Invalid email or password';
      }
    },
    error: (err) => {
      console.error('Login error:', err); 
      this.errorMessage = 'Server error. Please try again later.';
    }
  });
}

}



