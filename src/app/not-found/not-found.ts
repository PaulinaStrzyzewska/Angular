import { Component, inject } from '@angular/core';
import {Router, RouterLink} from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  styleUrl: './not-found.css',
  templateUrl: './not-found.html',
})
export class NotFound {
  private router = inject(Router);

  get requestedUrl(): string {
    return this.router.url;
  }
}
