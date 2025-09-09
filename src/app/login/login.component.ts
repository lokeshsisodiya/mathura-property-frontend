
// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { EnquiryService } from '../enquiry.service';  
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-login',
//   standalone: false,
//   templateUrl: './login.component.html',
//   styleUrls: ['./login.component.css']
// })
// export class LoginComponent {
//   loginForm: FormGroup;
//   submitted = false;
//   showPassword = false;
//   errorMessage = '';

//   constructor(
//     private fb: FormBuilder,
//     private enquiryService: EnquiryService,
//     private router: Router
//   ) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', [Validators.required, Validators.minLength(6)]],
//     });
//   }
//   logoutUser() {
//   localStorage.removeItem('token');
//   this.router.navigate(['/login']);
// }

// loginUser() {
//   localStorage.setItem('token', 'true');
//   this.router.navigate(['/home']);
// }


//   get f() {
//     return this.loginForm.controls;
//   }

//   togglePassword() {
//     this.showPassword = !this.showPassword;
//   }

//   onSubmit() {
//   this.submitted = true;
//   this.errorMessage = '';


//   if (this.loginForm.invalid) {
//     return;
//   }


//   const loginData = {
//     email: this.loginForm.value.email,
//     password: this.loginForm.value.password
//   };

  
//   console.log('Login Data:', loginData);


//   this.enquiryService.login(loginData).subscribe({
//     next: (res: any) => {
//        console.log('Login Response:', res);
//       console.log('Login Response:', res); 

//       if (res.token) {
     
//         localStorage.setItem('token', res.token);

 
//         alert('Login successful!');
//         this.router.navigate(['/home']);
//       } else {
     
//         this.errorMessage = res.message || 'Invalid email or password';
//       }
//     },
//     error: (err) => {
//       console.error('Login error:', err); 
//       this.errorMessage = 'Server error. Please try again later.';
//     }
//   });
// }

// }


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
    //  Form initialization
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  //  Logout Method
  logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('role'); 
    this.router.navigate(['/login']);
  }

  //  Submit Handler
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

    // this.enquiryService.login(loginData).subscribe({
    //   next: (res: any) => {
    //     console.log('Login Response:', res);

    //     if (res.token && res.role) {
    //       localStorage.setItem('token', res.token);
    //       localStorage.setItem('role', res.role);

    //       alert('Login successful!');


    //       if (res.role === 'admin') {
    //         this.router.navigate(['/admin-dashboard']);
    //       } else {
    //         this.router.navigate(['/user-dashboard']);
    //       }

    //     } else {
    //       this.errorMessage = res.message || 'Invalid email or password';
    //     }
    //   },
    //   error: (err) => {
    //     console.error('Login error:', err);
    //     this.errorMessage = 'Server error. Please try again later.';
    //   }
    // });

    this.enquiryService.login(this.loginForm.value).subscribe((res: any) => {
  if (res.token && res.user?.role) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('role', res.user.role);

    if (res.user.role === 'admin') {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.router.navigate(['/user-dashboard']);
    }
  }
});

  }

  //  Accessor for form controls
  get f() {
    return this.loginForm.controls;
  }

  //  Toggle password visibility
  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
