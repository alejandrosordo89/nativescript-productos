import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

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
  private readonly apiUrl = 'https://cavalry-blanching-untaxed.ngrok-free.dev/productos';
  private productos: Producto[] = [];
  private favoritos: Producto[] = [];

  private catalogoExtra: Omit<Producto, 'id'>[] = [
    { nombre: 'Mouse Ergonómico Inalámbrico', precio: 950, descripcion: 'Sensor óptico de alta precisión y batería recargable.', categoria: 'Periféricos', favorito: false },
    { nombre: 'Webcam Full HD 1080p', precio: 1200, descripcion: 'Micrófono dual integrado con enfoque automático.', categoria: 'Accesorios', favorito: false },
    { nombre: 'Disco SSD Externo 1TB', precio: 2100, descripcion: 'Transferencia ultrarrápida USB-C resistente a golpes.', categoria: 'Almacenamiento', favorito: false },
    { nombre: 'Hub USB-C 7 en 1', precio: 890, descripcion: 'Salida HDMI 4K, lector SD y carga rápida PD.', categoria: 'Accesorios', favorito: false }
  ];

  constructor(private http: HttpClient) {}

  obtenerProductosApi(terminoBusqueda: string = ''): Observable<Producto[]> {
    const headers = new HttpHeaders({
      'ngrok-skip-browser-warning': 'true'
    });

    let params = new HttpParams();
    if (terminoBusqueda.trim()) {
      params = params.set('q', terminoBusqueda.trim());
    }

    return this.http.get<Producto[]>(this.apiUrl, { headers, params }).pipe(
      tap((lista) => {
        this.productos = lista.map((item) => ({
          ...item,
          favorito: this.esFavorito(item.id)
        }));
      })
    );
  }

  getProductos(): Producto[] {
    return this.productos;
  }

  getProductoPorId(id: number): Producto | undefined {
    return this.productos.find(p => p.id === id);
  }

  getFavoritos(): Producto[] {
    return this.favoritos;
  }

  esFavorito(id: number): boolean {
    return this.favoritos.some(f => f.id === id);
  }

  toggleFavorito(item: Producto): boolean {
    const index = this.favoritos.findIndex(f => f.id === item.id);
    if (index >= 0) {
      this.favoritos.splice(index, 1);
      item.favorito = false;
      return false;
    } else {
      item.favorito = true;
      this.favoritos.push({ ...item, favorito: true });
      return true;
    }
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
