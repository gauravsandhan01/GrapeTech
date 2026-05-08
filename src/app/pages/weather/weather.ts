import { Component } from '@angular/core';
import { WeatherService } from '../../services/weather';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-weather',
  imports: [FormsModule,CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather {city: string = 'London';
  weatherData: any;

  constructor(private weatherService: WeatherService) {}

  getWeather() {
    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => {
        this.weatherData = data;
      },
      error: (err) => {
        console.log("Error fetching weather:", err);
      }
    });
  }
}


