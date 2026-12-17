import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { AppState, quitarLeerAhora } from '../store/leer-ahora.store';
import { Producto } from '../productos/services/productos.service'; // ajusta la ruta si tu interfaz está en otro archivo

@Component({
  standalone: false,
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  leerAhora$: Observable<Producto[]>;

  constructor(private store: Store<AppState>) {
    this.leerAhora$ = this.store.select('leerAhora');
  }

  ngOnInit(): void {
    // Init your component properties here.
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }

  quitar(id: number): void {
    this.store.dispatch(quitarLeerAhora({ id }));
  }
}
