import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialogComponent } from '../../../shared/components/error-dialog/error-dialog.component';

@Component({
  selector: 'app-admin-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class AdminLoginComponent {
  public loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.auth.login(this.loginForm.value).subscribe({
      next: () => {
        if (this.auth.getRole() === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.auth.logout();
          this.dialog.open(ErrorDialogComponent, {
            data: { message: 'Access denied' },
            width: '300px',
          });
        }
      },
      error: (err) => {
        this.dialog.open(ErrorDialogComponent, {
          data: { message: err.error?.message || 'Login failed' },
          width: '300px',
        });
      },
    });
  }
}
