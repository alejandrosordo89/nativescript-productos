import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Laptop Pro 15', precio: 24500, descripcion: 'Procesador de alto rendimiento, 16GB RAM y 512GB SSD.' },
    { id: 2, nombre: 'Audífonos Bluetooth', precio: 1850, descripcion: 'Cancelación activa de ruido y batería de 30 horas.' },
    { id: 3, nombre: 'Teclado Mecánico', precio: 1490, descripcion: 'Switches táctiles silenciosos con retroiluminación.' },
    { id: 4, nombre: 'Monitor 27" 4K', precio: 6800, descripcion: 'Panel IPS con colores precisos ideal para desarrollo.' }
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoPorId(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }
}
