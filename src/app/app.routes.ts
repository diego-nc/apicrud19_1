import { Routes } from '@angular/router';
import { ProductoComponent } from './components/producto/producto.component';
import { EditProductoComponent } from './components/producto/edit-producto/edit-producto.component';
import { CreateProductoComponent } from './components/producto/create-producto/create-producto.component';
import { AppComponent } from './app.component';

export const routes: Routes = [
  //{ path: '', component: AppComponent },
  { path: 'producto', component: ProductoComponent },
  { path: 'producto/edit/:id', component: EditProductoComponent },
  { path: 'producto/create', component: CreateProductoComponent },
  { path: '**', redirectTo: 'producto' },
];
