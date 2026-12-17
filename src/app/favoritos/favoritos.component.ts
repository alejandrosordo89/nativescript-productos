import { Component, OnInit } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Producto, ProductosService } from '../productos/services/productos.service';

@Component({
  selector: 'ns-favoritos',
  templateUrl: './favoritos.component.html',
  standalone: false
})
export class FavoritosComponent implements OnInit {
  favoritos: Producto[] = [];

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.cargarFavoritos();
  }

  cargarFavoritos(): void {
    this.favoritos = [...this.productosService.getFavoritos()];
  }

  quitarFavorito(item: Producto): void {
    this.productosService.toggleFavorito(item);
    this.cargarFavoritos();
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
