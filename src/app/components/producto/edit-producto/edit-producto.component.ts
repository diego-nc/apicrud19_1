import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ProductoService } from '../../../services/producto.service';
import { Producto } from '../../../interfaces/producto';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-edit-producto',
  imports: [RouterLink],
  templateUrl: './edit-producto.component.html',
  styleUrl: './edit-producto.component.css',
})
export class EditProductoComponent implements OnInit {
  constructor() {}
  id = input.required<number>();
  productoService = inject(ProductoService);
  router = inject(Router);

  idProducto = signal(0);
  nombre = signal('');
  precio = signal(0);
  stock = signal(0);

  ngOnInit(): void {
    this.productoService.getProducto(this.id()).subscribe((producto) => {
      //console.log(producto);
      this.idProducto.set(producto.id!);
      this.nombre.set(producto.nombre);
      this.precio.set(producto.precio);
      this.stock.set(producto.stock);
    });
  }

  updateProducto(id: number) {
    const productoEdit: Producto = {
      id: this.idProducto(),
      nombre: this.nombre(),
      precio: this.precio(),
      stock: this.stock(),
    };
    //console.log(productoEdit);
    this.productoService.putProducto(id, productoEdit).subscribe(() => {
      this.router.navigate(['producto']);
    });
  }
}
