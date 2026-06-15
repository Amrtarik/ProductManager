import { Component, inject } from '@angular/core';
import { ProductsService } from '../../Services/productService';
import { IProduct } from '../../common/IProduct';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.html'
})
export class ProductDetails {

  productService = inject(ProductsService);
    private route = inject(ActivatedRoute);


  product?: IProduct;

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = this.productService.getProductByID(id);
  }

}