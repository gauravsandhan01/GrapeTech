import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface NavLabels {
  home: string;
  about: string;
  weather: string;
  diseases: string;
  calendar: string;
  market: string;
  fertilizers: string;
  community: string;
  contact: string;
  dashboard: string;
  login: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isMenuOpen: boolean = false;
  currentLang: string = 'en';
  isDarkMode: boolean = true;

  navLabels: Record<string, NavLabels> = {
    en: {
      home: 'Home',
      about: 'About',
      weather: 'Weather',
      diseases: 'Diseases',
      calendar: 'Calendar',
      market: 'Market',
      fertilizers: 'Fertilizers',
      community: 'Community',
      contact: 'Contact',
      dashboard: 'Dashboard',
      login: 'Login'
    },
    mr: {
      home: 'मुख्य पृष्ठ',
      about: 'आमच्याबद्दल',
      weather: 'हवामान',
      diseases: 'रोग',
      calendar: 'कॅलेंडर',
      market: 'बाजारभाव',
      fertilizers: 'खते',
      community: 'चर्चा',
      contact: 'संपर्क',
      dashboard: 'डॅशबोर्ड',
      login: 'लॉगिन'
    }
  };

  constructor() {
    const savedLang = localStorage.getItem('language') || 'en';
    this.currentLang = savedLang;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    this.isDarkMode = savedTheme === 'dark';
    this.applyTheme();
  }

  get labels(): NavLabels {
    return this.navLabels[this.currentLang] || this.navLabels['en'];
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  changeLanguage(lang: string): void {
    this.currentLang = lang;
    localStorage.setItem('language', lang);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.isMenuOpen) {
      this.isMenuOpen = false;
    }
  }
}
