import { Component } from '@angular/core';
import { Random } from './random/random';
import { List } from './list/list';

@Component({
  imports: [Random, List],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  message = 'Witaj w mojej aplikacji Angular!';
}
