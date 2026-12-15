import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';

@Component({
  selector: 'ns-detalle',
  templateUrl: './detalle.component.html',
  standalone: false,
})
export class DetalleComponent {
  constructor(private routerExtensions: RouterExtensions) {}

  volver(): void {
    this.routerExtensions.back();
  }
}
