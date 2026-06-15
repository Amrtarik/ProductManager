import { Injectable } from '@angular/core';
import { IProduct } from '../common/IProduct';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  getAllProducts(): IProduct[] {
    return this.products;
  }

  products: IProduct[] = [
  {
    ID: 1,
    Name: 'Laptop',
    Quantity: 10,
    Price: 25000,
    Img: 'https://picsum.photos/id/1/200',
    CategoryID: 1
  },
  {
    ID: 2,
    Name: 'Smart Phone',
    Quantity: 15,
    Price: 18000,
    Img: 'https://picsum.photos/id/2/200',
    CategoryID: 1
  },
  {
    ID: 3,
    Name: 'Smart Watch',
    Quantity: 8,
    Price: 5000,
    Img: 'https://picsum.photos/id/3/200',
    CategoryID: 1
  },
  {
    ID: 4,
    Name: 'Wireless Headphones',
    Quantity: 12,
    Price: 2500,
    Img: 'https://picsum.photos/id/4/200',
    CategoryID: 1
  },
  {
    ID: 5,
    Name: 'T-Shirt',
    Quantity: 20,
    Price: 400,
    Img: 'https://picsum.photos/id/5/200',
    CategoryID: 2
  },
  {
    ID: 6,
    Name: 'Jeans',
    Quantity: 18,
    Price: 800,
    Img: 'https://picsum.photos/id/6/200',
    CategoryID: 2
  },
  {
    ID: 7,
    Name: 'Jacket',
    Quantity: 6,
    Price: 1200,
    Img: 'https://picsum.photos/id/7/200',
    CategoryID: 2
  },
  {
    ID: 8,
    Name: 'Sneakers',
    Quantity: 14,
    Price: 1500,
    Img: 'https://picsum.photos/id/8/200',
    CategoryID: 2
  }
];

  getProductsByCatID(catID: number): IProduct[] {
    return this.products.filter(
      p => p.CategoryID === catID
    );
  }

  getProductByID(prodID: number): IProduct | undefined {
    return this.products.find(
      p => p.ID === prodID
    );
  }
}