export interface Producto {
  id?: number;
  nombre: string;
  precio: number;
  stock: number;
}

export interface ProductoCreate {
  nombre: string;
  precio: number;
  stock: number;
}
