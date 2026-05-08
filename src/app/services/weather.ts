import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  apiKey = "cb6538f8a8fc4df1be49";
  apiUrl = "http://api.weatherapi.com/v1/current.json";

  constructor(private http: HttpClient) {}

  // Function to fetch weather data
  getWeather(city: string): Observable<any> {
    return this.http.get(
      `${this.apiUrl}?key=${this.apiKey}&q=${city}&aqi=yes`
    );
  }
}
  
