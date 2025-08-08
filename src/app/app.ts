import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from "./product-card/product-card";
import { Book } from './book/book';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard,Book],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
