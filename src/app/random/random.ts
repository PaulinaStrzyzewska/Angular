import { Component, inject, Input } from '@angular/core';
import { RandomService } from '../random.service';

@Component({
  imports: [],
  selector: 'app-random',
  styleUrl: './random.css',
  templateUrl: './random.html',
})
export class Random {
  @Input() max = 10;

  private randomService = inject(RandomService);
  value: number | null = null;

  generate(): void {
    this.value = this.randomService.getRandomNumber(this.max);
  }

  get isLow(): boolean {
    return this.value !== null && this.value <= 0.5 * this.max;
  }

}
