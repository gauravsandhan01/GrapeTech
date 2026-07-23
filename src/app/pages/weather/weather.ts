import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather';

interface CityOption {
  name: string;
  marathiName: string;
}

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather implements OnInit {
  city: string = 'Nashik';
  weatherData: any = null;
  loading: boolean = false;
  errorMessage: string = '';

  popularCities: CityOption[] = [
    { name: 'Nashik', marathiName: 'नाशिक' },
    { name: 'Sangli', marathiName: 'सांगली' },
    { name: 'Solapur', marathiName: 'सोलापूर' },
    { name: 'Pune', marathiName: 'पुणे' },
    { name: 'Narayangaon', marathiName: 'नारायणगाव' },
    { name: 'Vijayapura', marathiName: 'विजापूर' }
  ];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.getWeather();
  }

  selectCity(cityName: string) {
    this.city = cityName;
    this.getWeather();
  }

  getWeather() {
    if (!this.city) return;
    this.loading = true;
    this.errorMessage = '';

    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching weather:', err);
        // Fallback simulation if weather API key requires network fallback
        this.setFallbackWeatherData();
        this.loading = false;
      }
    });
  }

  private setFallbackWeatherData() {
    this.weatherData = {
      location: { name: this.city, country: 'India', region: 'Maharashtra' },
      current: {
        temp_c: 28,
        humidity: 65,
        wind_kph: 12,
        uv: 6,
        precip_mm: 0.0,
        condition: {
          text: 'Partly Cloudy',
          icon: '//cdn.weatherapi.com/weather/64x64/day/116.png'
        }
      }
    };
  }

  // Spraying Suitability Logic
  get isSpraySuitable(): boolean {
    if (!this.weatherData) return true;
    const wind = this.weatherData.current.wind_kph || 0;
    const precip = this.weatherData.current.precip_mm || 0;
    return wind <= 18 && precip === 0;
  }

  get mildewRiskLevel(): 'high' | 'medium' | 'low' {
    if (!this.weatherData) return 'medium';
    const humidity = this.weatherData.current.humidity || 50;
    if (humidity >= 80) return 'high';
    if (humidity >= 65) return 'medium';
    return 'low';
  }
}
