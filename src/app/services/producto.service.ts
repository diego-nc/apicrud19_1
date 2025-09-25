import { inject, Injectable } from '@angular/core';
import { Producto } from '../interfaces/producto';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  constructor() {}
  private apiurl = environment.apiUrl + '/api/Producto';
  private http = inject(HttpClient);

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiurl);
  }

  getProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiurl}/${id}`);
  }

  postProducto(producto: Producto) {
    return this.http.post(this.apiurl, producto);
  }

  putProducto(id: number, producto: Producto) {
    return this.http.put(`${this.apiurl}/${id}`, producto);
  }

  deleteProducto(id: number) {
    return this.http.delete(`${this.apiurl}/${id}`);
  }
}
