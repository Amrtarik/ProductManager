import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../common/IProduct'; // Adjust path if needed
import { ICategory } from '../../common/ICategory'; // Adjust path if needed
import { ProductsService } from '../../Services/productService';
@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.html', // Matches your log
  styleUrls: ['./product.css']
})
export class Product implements OnInit {
  constructor(private productService: ProductsService) {}
  ngOnInit(): void {
  this.ProductList =
    this.productService.getAllProducts();
  }

  // Notice the compiler calls this 'Product'
  // 1. Fix: Ensure CategoryList is capitalized exactly like this
  CategoryList: ICategory[] = [
    { ID: 1, Name: 'Electronics' },
    { ID: 2, Name: 'Fashion' }
  ];

  ProductList: IProduct[] = [];

  // 2. Fix: Add the missing search/filter state variables
  searchText: string = '';
  selectedCategoryId: number = 0; // The template was looking for this camelCase name

  // 3. Fix: Add the missing method the click event is calling
  buyProduct(product: IProduct): void {
    if (product.Quantity > 0) {
      product.Quantity--;
    }
  }

  // Helper for filtering products in template
  get filteredProducts(): IProduct[] {
    return this.ProductList.filter(product => {
      const matchesSearch = product.Name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesCategory = this.selectedCategoryId == 0 || product.CategoryID == this.selectedCategoryId;
      return matchesSearch && matchesCategory;
    });
  }
}