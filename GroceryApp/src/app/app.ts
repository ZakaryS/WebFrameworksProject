import { Component, signal } from '@angular/core';
import { HomeList } from './home-list/home-list';

@Component({
  selector: 'app-root',
  imports: [HomeList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('GroceryApp');
}
