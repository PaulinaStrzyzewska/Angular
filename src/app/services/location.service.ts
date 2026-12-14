import { Injectable } from '@angular/core';
import { WeatherLocation } from '../models/weather';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private readonly locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL' },
    { id: 2, city: 'Police', country: 'PL' },
    { id: 3, city: 'Gdańsk', country: 'PL' },
  ];

  getLocations(): WeatherLocation[] {
    return this.locations;
  }

  getLocationById(id: number): WeatherLocation | undefined {
    return this.locations.find((location) => location.id === id);
  }
}
