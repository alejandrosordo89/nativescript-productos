import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Producto, ProductosService } from '../services/productos.service';

@Component({
  selector: 'ns-detalle',
  templateUrl: './detalle.component.html',
  standalone: false
})
export class DetalleComponent implements OnInit {
  producto?: Producto;

  constructor(
    private route: ActivatedRoute,
    private productosService: ProductosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.producto = this.productosService.getProductoPorId(id);
  }

  volver(): void {
    this.routerExtensions.back();
  }
}
