import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    console.log('AuthGuard activated. Token:', token);

    if (token && token.length > 0) {

      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  }
}
