import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  activeTab: 'login' | 'register' | 'otp' = 'login';
  userRole: 'farmer' | 'expert' | 'trader' = 'farmer';

  // Form Fields
  email: string = '';
  password: string = '';
  mobile: string = '';
  fullName: string = '';
  district: string = 'Nashik';
  acres: number = 5;

  otpSent: boolean = false;
  otpCode: string = '';
  loginSuccess: boolean = false;

  constructor(private router: Router) {}

  switchTab(tab: 'login' | 'register' | 'otp') {
    this.activeTab = tab;
    this.otpSent = false;
    this.loginSuccess = false;
  }

  sendOtp() {
    if (this.mobile && this.mobile.length >= 10) {
      this.otpSent = true;
    }
  }

  handleLogin() {
    this.loginSuccess = true;
    setTimeout(() => {
      this.router.navigate(['/dashboard']);
    }, 1200);
  }
}
