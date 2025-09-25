import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductoService } from '../../../services/producto.service';
import { Producto } from '../../../interfaces/producto';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-create-producto',
  imports: [RouterLink],
  templateUrl: './create-producto.component.html',
  styleUrl: './create-producto.component.css',
})
export class CreateProductoComponent {
  router = inject(Router);
  private productoService = inject(ProductoService);
  nombre = signal('');
  precio = signal(0);
  stock = signal(0);

  createProducto() {
    const newProducto: Producto = {
      nombre: this.nombre(),
      precio: this.precio(),
      stock: this.stock(),
    };

    console.log(newProducto);
    this.productoService
      .postProducto(newProducto)
      .subscribe(() => this.router.navigate(['producto']));
  }
}
