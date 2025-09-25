import { Component, inject } from '@angular/core';
import { ProductoService } from '../../services/producto.service';
import { Producto } from '../../interfaces/producto';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-producto',
  imports: [RouterLink],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css',
})
export class ProductoComponent {
  private productoService = inject(ProductoService);
  router = inject(Router);
  productos?: Producto[];
  constructor() {
    this.all();
  }

  all() {
    this.productoService.getProductos().subscribe((response) => {
      this.productos = response;
      //console.log(response);
    });
  }

  deleteProducto(id?: number) {
    this.productoService.deleteProducto(id!).subscribe(() => {
      this.router.navigate(['producto']);
    });
  }
}
