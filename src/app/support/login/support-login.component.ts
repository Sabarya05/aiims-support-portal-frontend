import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SupportAuthService } from '../services/support-auth.service';

@Component({
  selector: 'app-support-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-login.component.html',
  styleUrls: ['./support-login.component.css']
})
export class SupportLoginComponent {

  username = '';
  email = '';
  password = '';

  isRegister = false;
  isLoading = false;

  // ✅ messages
  errorMessage = '';
  successMessage = '';

  constructor(
    private supportAuth: SupportAuthService,
    private router: Router
  ) {}

  toggleMode(): void {
    this.isRegister = !this.isRegister;

    this.username = '';
    this.email = '';
    this.password = '';
    this.errorMessage = '';
    this.successMessage = '';
  }

  submit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const username = this.username.trim();
    const email = this.email.trim();
    const password = this.password.trim();

    if (!username || !password || (this.isRegister && !email)) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    this.isLoading = true;

    if (this.isRegister) {
      this.register(username, email, password);
    } else {
      this.login(username, password);
    }
  }

  // --------------------
  // REGISTER
  // --------------------
  private register(username: string, email: string, password: string): void {
    this.supportAuth.register(username, email, password).subscribe({
      next: () => {
        this.successMessage = 'Registration successful. Please login.';
        this.errorMessage = '';
        this.isRegister = false;

        this.username = '';
        this.email = '';
        this.password = '';
        this.isLoading = false;
      },
      error: err => {
        this.errorMessage =
          err?.error?.message || 'Registration failed';
        this.successMessage = '';
        this.isLoading = false;
      }
    });
  }

  // --------------------
  // LOGIN
  // --------------------
  private login(username: string, password: string): void {
    this.supportAuth.login(username, password).subscribe({
      next: () => {
        this.successMessage = 'Login successful. Redirecting...';
        this.errorMessage = '';
        this.isLoading = false;

        // ✅ guaranteed navigation
        setTimeout(() => {
          this.router.navigate(['/support/dashboard']);
        }, 500);
      },
      error: err => {
        this.errorMessage =
          err?.error?.message || 'Invalid username or password';
        this.successMessage = '';
        this.isLoading = false;
      }
    });
  }
}
