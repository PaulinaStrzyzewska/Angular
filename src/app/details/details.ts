import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocationService } from '../services/location.service';
import { WeatherService } from '../services/weather.service';
import { WeatherLocation, Measurement } from '../models/weather';

@Component({
  imports: [RouterLink],
  selector: 'app-details',
  styleUrl: './details.css',
  templateUrl: './details.html',
})
export class Details implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private locationService = inject(LocationService);
  private weatherService = inject(WeatherService);

  locationId: string | null = null;
  location: WeatherLocation | undefined;
  measurements: Measurement[] = [];

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.locationId = params.get('id');

      const id = Number(this.locationId);
      this.location = this.locationService.getLocationById(id);
      this.measurements = this.location
        ? this.weatherService.getMeasurements(id)
        : [];
    });
  }
}
