import { Component,OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {
form: FormGroup;
  token!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {
    this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {
    this.token = this.route.snapshot.paramMap.get('token')!;
      this.route.params.subscribe(params => {
    this.token = params['token'];
  });
  }

  resetPassword() {
    if (this.form.valid) {
      this.http.put(`http://localhost:5000/api/users/reset-password/${this.token}`, this.form.value)
        .subscribe({
          next: res => {
            Swal.fire('Success', 'Password reset successful', 'success');
            this.router.navigate(['/login']);
          },
          error: err => Swal.fire('Error', err.error.message, 'error')
        });
    }
  }
}
