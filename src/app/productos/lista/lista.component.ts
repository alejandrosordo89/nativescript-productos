import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, Dialogs, isAndroid, Utils, View } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

import { Producto, ProductosService } from '../services/productos.service';

declare const android: any;

@Component({
  selector: 'ns-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css'],
  standalone: false
})
export class ListaComponent implements OnInit {
  productos: Producto[] = [];
  productosFiltrados: Producto[] = [];
  textoBusqueda: string = '';
  mensajePlataforma: string = '';

  constructor(
    private productosService: ProductosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.productos = this.productosService.getProductos();
    this.filtrarProductos();
    if (isAndroid) {
      this.mensajePlataforma = 'Ejecutando versión exclusiva para Android';
    }
  }

  private mostrarToast(mensaje: string): void {
    if (isAndroid) {
      const activity = Application.android.foregroundActivity || Application.android.startActivity;
            const context = activity || Utils.android.getApplicationContext();
            android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_LONG).show();
          }
        }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }

  // Punto 6 y 7: Búsqueda en tiempo real con [(ngModel)] y validación
  filtrarProductos(): void {
    const termino = this.textoBusqueda.trim().toLowerCase();
    if (!termino) {
      this.productosFiltrados = [...this.productos];
      return;
    }
    this.productosFiltrados = this.productos.filter(
      p =>
        p.nombre.toLowerCase().includes(termino) ||
        p.categoria.toLowerCase().includes(termino)
    );
  }

  // Punto 2: Navegación programática con RouterExtensions.navigate
  verDetalle(producto: Producto): void {
    this.routerExtensions.navigate(['/productos/detalle', producto.id]);
  }

  // Punto 3: Pull to Refresh agregando elementos desde el servicio
  onPullToRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const nuevo = this.productosService.agregarProductoAleatorio();
      this.productos = this.productosService.getProductos();
      this.filtrarProductos();
      pullRefresh.refreshing = false;
      this.mostrarToast(`Nuevo producto agregado: ${nuevo.nombre}`);
    }, 800);
  }

  // Punto 4 y 5: Diálogo action para cambiar categoría + Toast de confirmación
  cambiarCategoria(producto: Producto): void {
    Dialogs.action({
      title: 'Cambiar categoría',
      message: `Selecciona la nueva categoría para ${producto.nombre}:`,
      cancelButtonText: 'Cancelar',
      actions: ['Computación', 'Audio', 'Periféricos', 'Monitores', 'Accesorios']
    }).then((opcionSeleccionada) => {
      if (opcionSeleccionada && opcionSeleccionada !== 'Cancelar') {
        producto.categoria = opcionSeleccionada;
        this.mostrarToast(`Categoría actualizada a: ${opcionSeleccionada}`);
      }
    });
  }

  // Punto 8 y 9: Gesto longPress + Animación (rotación y escala) + cambio de estado/color
  onLongPress(args: any, producto: Producto): void {
    producto.favorito = !producto.favorito;
    const vista = args.view as View;

    if (vista) {
      vista
        .animate({
          rotate: 360,
          scale: { x: 1.15, y: 1.15 },
          duration: 300
        })
        .then(() =>
          vista.animate({
            rotate: 0,
            scale: { x: 1, y: 1 },
            duration: 200
          })
        );
    }

    const estado = producto.favorito ? 'agregado a favoritos ⭐' : 'quitado de favoritos';
    this.mostrarToast(`${producto.nombre} ${estado}`);
  }
}
