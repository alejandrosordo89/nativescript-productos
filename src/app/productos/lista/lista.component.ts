import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application, isAndroid } from '@nativescript/core';
import { Producto, ProductosService } from '../services/productos.service';

@Component({
  selector: 'ns-lista',
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.css'],
  standalone: false,
})
export class ListaComponent implements OnInit {
  productos: Producto[] = [];
mensajePlataforma: string = '';
  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.productos = this.productosService.getProductos();
    if (isAndroid) {
      this.mensajePlataforma = 'Ejecutando versión exclusiva para Android';
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
