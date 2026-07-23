import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Quick Market Ticker Data
  marketRates = [
    { variety: 'Thompson Seedless', market: 'Nashik APMC', price: '₹75 - ₹95/kg', trend: 'up' },
    { variety: 'Manik Chaman', market: 'Sangli APMC', price: '₹80 - ₹110/kg', trend: 'up' },
    { variety: 'Super Sonaka', market: 'Pune APMC', price: '₹70 - ₹90/kg', trend: 'down' },
    { variety: 'Sharad Seedless (Black)', market: 'Solapur APMC', price: '₹90 - ₹130/kg', trend: 'up' },
    { variety: 'Export Grade (Europe)', market: 'Nashik Export', price: '₹140 - ₹175/kg', trend: 'up' }
  ];

  // Quick Disease Symptom Selector
  symptomsList = [
    { text: 'White powder on leaves/grapes', disease: 'Powdery Mildew (भुरी)', route: '/diseases' },
    { text: 'Oily yellow spots on leaf top', disease: 'Downy Mildew (केवडा)', route: '/diseases' },
    { text: 'Black sunken spots on berries', disease: 'Black Rot (करपा)', route: '/diseases' },
    { text: 'Red/Brown spots on shoots', disease: 'Anthracnose (तांबेरा)', route: '/diseases' }
  ];
}
