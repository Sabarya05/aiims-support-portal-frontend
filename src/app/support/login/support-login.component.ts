import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-support-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './support-login.component.html'
})
export class SupportLoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) {}

  // ✅ ADD THIS METHOD
  login() {
    console.log('Support login clicked');
    this.router.navigate(['/support/dashboard']);
  }
}
