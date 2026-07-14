import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  searchTerm = '';

  products: Product[] = [
    { id: 1, name: 'Laptop', price: 999, category: 'Electronics', inStock: true },
    { id: 2, name: 'Smartphone', price: 699, category: 'Electronics', inStock: false },
    { id: 3, name: 'Headphones', price: 149, category: 'Audio', inStock: true },
    { id: 4, name: 'Coffee Maker', price: 89, category: 'Appliances', inStock: true },
    { id: 5, name: 'Running Shoes', price: 120, category: 'Apparel', inStock: false },
    { id: 6, name: 'Backpack', price: 50, category: 'Apparel', inStock: true }
  ];

  get filteredProducts(): Product[] {
    if (!this.searchTerm.trim()) {
      return this.products;
    }
    const cleanTerm = this.searchTerm.toLowerCase().trim();
    return this.products.filter(p => 
      p.name.toLowerCase().includes(cleanTerm) || 
      p.category.toLowerCase().includes(cleanTerm)
    );
  }

  handleAddToCart(product: Product): void {
    alert(`${product.name} has been added to your cart!`);
  }
}