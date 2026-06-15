import { Routes } from '@angular/router';

import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { NotFound } from './not-found/not-found';
import { Product } from './Products/product/product';
import { ProductDetails } from './Products/product-details/product-details';
import { Register } from './Auth/register/register';
import { Login } from './Auth/login/login';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
  {
    path: 'home',
    component: Home
  },
  {
  path: 'register',
  component: Register
},
{
  path: 'login',
  component: Login
},
  {
    path: 'about',
    component: AboutUs
  },
  {
    path: 'contact',
    component: ContactUs
  },
  {
    path: 'products',
    component: Product
  },
{path: 'products/:id', component: ProductDetails}, // Optional: For product details page
  {
    path: '**',
    component: NotFound
  }
];