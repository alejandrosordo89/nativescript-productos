import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, Dialogs, isAndroid, Utils, View } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Store } from '@ngrx/store';
import { agregarLeerAhora, AppState } from '../../store/leer-ahora.store';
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
    private routerExtensions: RouterExtensions,
    private cdr: ChangeDetectorRef,
    private zone: NgZone,
    private store: Store<AppState>
  ) {}

  ngOnInit(): void {
    if (isAndroid) {
      this.mensajePlataforma = 'Ejecutando versión exclusiva para Android';
    }
    this.cargarProductosDesdeApi();
  }

  alCargarPantalla(): void {
    this.cargarProductosDesdeApi();
  }

  cargarProductosDesdeApi(callbackFinal?: () => void): void {
    this.productosService.obtenerProductosApi(this.textoBusqueda).subscribe({
      next: (datos) => {
        this.zone.run(() => {
          this.productos = Array.isArray(datos) ? [...datos] : [];
          this.productosFiltrados = [...this.productos];
          this.cdr.detectChanges();
          if (callbackFinal) {
            callbackFinal();
          }
        });
      },
      error: (err) => {
        this.zone.run(() => {
          console.error('Error al consultar API:', JSON.stringify(err));
          this.mostrarToast('Error de conexión con la API (revisa Express/Ngrok)');
          if (callbackFinal) {
            callbackFinal();
          }
        });
      }
    });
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

  filtrarProductos(): void {
    this.cargarProductosDesdeApi();
  }

  verDetalle(producto: Producto): void {
    this.routerExtensions.navigate(['/productos/detalle', producto.id]);
  }

  onPullToRefresh(args: any): void {
    const pullRefresh = args.object;
    this.cargarProductosDesdeApi(() => {
      pullRefresh.refreshing = false;
      this.mostrarToast('Lista actualizada desde el servidor API');
    });
  }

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

toggleFavorito(item: Producto): void {
    const agregado = this.productosService.toggleFavorito(item);
    const estado = agregado ? 'agregado a favoritos' : 'quitado de favoritos';
    this.mostrarToast(`${item.nombre} ${estado}`);
    this.cdr.detectChanges();
 }
onLeerAhora(item: Producto): void {
    this.store.dispatch(agregarLeerAhora({ producto: item }));
    this.mostrarToast(`${item.nombre} agregado a Leer ahora`);
  }
}
