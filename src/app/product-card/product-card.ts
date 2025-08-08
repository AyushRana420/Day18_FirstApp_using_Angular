import { Component } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard { //Property binding
  productName = 'Wireless Headphones';
  productPrice = 99.99;
  addedToCart = false;
  likes:number = 0;

  addToCart() { //Event Binding
    this.addedToCart = true;
  }
  likeProduct(){
    this.likes++;
  }
}

