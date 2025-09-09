// import { Component } from '@angular/core';
// import { Injectable } from '@angular/core';
// import { CanActivate, Router } from '@angular/router';

// @Component({
//   selector: 'app-guards',
//   imports: [],
//   templateUrl: './guards.component.html',
//   styleUrl: './guards.component.css'
// })
// export class GuardsComponent implements CanActivate {


  
//   constructor(private router: Router) {}

//   canActivate(): boolean {
//     const role = localStorage.getItem('userRole');

//     if (role === 'admin') {
//       return true;
//     } else {
//       alert('Access Denied! Only admins allowed.');
//       this.router.navigate(['/not-authorized']);
//       return false;
//     }
//   }
// }


import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class GuardsComponent implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const role = localStorage.getItem('userRole');

    if (role === 'admin') {
      return true;
    } else {
      alert('Access Denied! Only admins allowed.');
      this.router.navigate(['/not-authorized']);
      return false;
    }
  }
}

