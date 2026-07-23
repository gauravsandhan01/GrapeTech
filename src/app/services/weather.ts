import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

export interface WeatherResult {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: {
    temp_c: number;
    humidity: number;
    wind_kph: number;
    uv: number;
    precip_mm: number;
    weatherCode: number;
    condition: {
      text: string;
      icon: string;
    };
  };
}

// Weather Code Mapping
const weatherCodeMap: Record<number, { text: string; icon: string }> = {
  0: { text: 'Clear Sky (निरभ्र आकाश)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/113.png' },
  1: { text: 'Mainly Clear', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' },
  2: { text: 'Partly Cloudy (थोडस ढगाळ)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' },
  3: { text: 'Overcast (ढगाळ हवामान)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/119.png' },
  45: { text: 'Foggy (धुके)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/248.png' },
  48: { text: 'Depositing Rime Fog', icon: 'https://cdn.weatherapi.com/weather/64x64/day/248.png' },
  51: { text: 'Light Drizzle (हलकी रिमझिम)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/266.png' },
  53: { text: 'Moderate Drizzle', icon: 'https://cdn.weatherapi.com/weather/64x64/day/296.png' },
  61: { text: 'Slight Rain (हलका पाऊस)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/296.png' },
  63: { text: 'Moderate Rain (पाऊस)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/302.png' },
  65: { text: 'Heavy Rain (मुसळधार पाऊस)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/308.png' },
  80: { text: 'Rain Showers', icon: 'https://cdn.weatherapi.com/weather/64x64/day/353.png' },
  95: { text: 'Thunderstorm (वादळी पाऊस)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/389.png' }
};

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search';
  private forecastUrl = 'https://api.open-meteo.com/v1/forecast';

  constructor(private http: HttpClient) {}

  getWeather(cityName: string): Observable<WeatherResult> {
    const geoApi = `${this.geocodingUrl}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

    return this.http.get<any>(geoApi).pipe(
      switchMap((geoRes) => {
        if (geoRes && geoRes.results && geoRes.results.length > 0) {
          const loc = geoRes.results[0];
          const lat = loc.latitude;
          const lon = loc.longitude;
          const name = loc.name;
          const region = loc.admin1 || loc.country || 'Maharashtra';

          const weatherApi = `${this.forecastUrl}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`;

          return this.http.get<any>(weatherApi).pipe(
            map((wRes) => {
              const current = wRes.current || {};
              const code = current.weather_code || 0;
              const cond = weatherCodeMap[code] || { text: 'Partly Cloudy', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' };

              return {
                location: {
                  name: name,
                  region: region,
                  country: loc.country || 'India',
                  lat: lat,
                  lon: lon
                },
                current: {
                  temp_c: Math.round(current.temperature_2m || 28),
                  humidity: Math.round(current.relative_humidity_2m || 65),
                  wind_kph: Math.round(current.wind_speed_10m || 12),
                  uv: 6,
                  precip_mm: current.precipitation || 0,
                  weatherCode: code,
                  condition: cond
                }
              };
            })
          );
        } else {
          return of(this.getFallbackWeather(cityName));
        }
      }),
      catchError(() => of(this.getFallbackWeather(cityName)))
    );
  }

  private getFallbackWeather(cityName: string): WeatherResult {
    return {
      location: { name: cityName, region: 'Maharashtra', country: 'India', lat: 20.0, lon: 73.78 },
      current: {
        temp_c: 28,
        humidity: 65,
        wind_kph: 12,
        uv: 6,
        precip_mm: 0,
        weatherCode: 2,
        condition: { text: 'Partly Cloudy (थोडस ढगाळ)', icon: 'https://cdn.weatherapi.com/weather/64x64/day/116.png' }
      }
    };
  }
}
