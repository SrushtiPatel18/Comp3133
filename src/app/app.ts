import { Component, signal } from '@angular/core';
import { HeroesComponent } from './heroes/heroes.component';


@Component({
  selector: 'app-root',
  imports: [HeroesComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}