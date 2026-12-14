import { Injectable } from '@angular/core';
import { Measurement } from '../models/weather';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private readonly measurementsByLocation: Record<number, Measurement[]> = {
    1: [
      { date: '2026-12-13', celsius: 5 },
      { date: '2026-12-14', celsius: 7 },
    ],
    2: [
      { date: '2026-12-13', celsius: 4 },
      { date: '2026-12-14', celsius: 6 },
    ],
    3: [
      { date: '2026-12-13', celsius: 3 },
      { date: '2026-12-14', celsius: 5 },
    ],
  };

  getMeasurements(locationId: number): Measurement[] {
    return this.measurementsByLocation[locationId] ?? [];
  }
}
