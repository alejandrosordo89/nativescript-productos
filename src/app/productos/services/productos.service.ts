import { Injectable } from '@angular/core';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  categoria: string;
  favorito?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    { id: 1, nombre: 'Laptop Pro 15', precio: 24500, descripcion: 'Procesador de alto rendimiento, 16GB RAM y 512GB SSD.', categoria: 'Computación', favorito: false },
    { id: 2, nombre: 'Audífonos Bluetooth', precio: 1850, descripcion: 'Cancelación activa de ruido y batería de 30 horas.', categoria: 'Audio', favorito: false },
    { id: 3, nombre: 'Teclado Mecánico', precio: 1490, descripcion: 'Switches táctiles silenciosos con retroiluminación RGB.', categoria: 'Periféricos', favorito: false },
    { id: 4, nombre: 'Monitor 27" 4K', precio: 6800, descripcion: 'Panel IPS con colores precisos ideal para desarrollo.', categoria: 'Monitores', favorito: false }
  ];

  private catalogoExtra: Omit<Producto, 'id'>[] = [
    { nombre: 'Mouse Ergonómico Inalámbrico', precio: 950, descripcion: 'Sensor óptico de alta precisión y batería recargable.', categoria: 'Periféricos', favorito: false },
    { nombre: 'Webcam Full HD 1080p', precio: 1200, descripcion: 'Micrófono dual integrado con enfoque automático.', categoria: 'Accesorios', favorito: false },
    { nombre: 'Disco SSD Externo 1TB', precio: 2100, descripcion: 'Transferencia ultrarrápida USB-C resistente a golpes.', categoria: 'Almacenamiento', favorito: false },
    { nombre: 'Hub USB-C 7 en 1', precio: 890, descripcion: 'Salida HDMI 4K, lector SD y carga rápida PD.', categoria: 'Accesorios', favorito: false }
  ];

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoPorId(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  agregarProductoAleatorio(): Producto {
    const randomIndex = Math.floor(Math.random() * this.catalogoExtra.length);
    const base = this.catalogoExtra[randomIndex];
    const nuevo: Producto = {
      ...base,
      id: this.productos.length + 1,
      nombre: `${base.nombre} #${this.productos.length + 1}`
    };
    this.productos.unshift(nuevo);
    return nuevo;
  }
}
