import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationService } from '../services/location.service';
import { WeatherLocation } from '../models/weather';

@Component({
  imports: [RouterLink],
  selector: 'app-locations',
  styleUrl: './locations.css',
  templateUrl: './locations.html',
})
export class Locations implements OnInit {
  private locationService = inject(LocationService);
  locations: WeatherLocation[] = [];

  ngOnInit(): void {
    this.locations = this.locationService.getLocations();
  }
}
