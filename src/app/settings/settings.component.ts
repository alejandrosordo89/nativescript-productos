import { Component, OnInit } from '@angular/core';
import { Application, ApplicationSettings, isAndroid, Utils } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

declare const android: any;

const KEY_USUARIO = 'nombre_usuario';

@Component({
  selector: 'ns-settings',
  templateUrl: './settings.component.html',
  standalone: false
})
export class SettingsComponent implements OnInit {
  nombreUsuario: string = '';
  nuevoNombre: string = '';
  editando: boolean = false;

  constructor() {}

  ngOnInit(): void {
    this.cargarUsuario();
  }

  cargarUsuario(): void {
    this.nombreUsuario = ApplicationSettings.getString(KEY_USUARIO, 'Invitado');
    this.nuevoNombre = this.nombreUsuario;
  }

  abrirEdicion(): void {
    this.nuevoNombre = this.nombreUsuario;
    this.editando = true;
  }

  cancelarEdicion(): void {
    this.editando = false;
  }

  guardarUsuario(): void {
    const limpio = (this.nuevoNombre || '').trim();
    if (!limpio) {
      this.mostrarToast('El nombre de usuario no puede estar vacío');
      return;
    }
    ApplicationSettings.setString(KEY_USUARIO, limpio);
    this.nombreUsuario = limpio;
    this.editando = false;
    this.mostrarToast(`Usuario guardado: ${limpio}`);
  }

  private mostrarToast(mensaje: string): void {
    if (isAndroid) {
      const activity = Application.android.foregroundActivity || Application.android.startActivity;
      const context = activity || Utils.android.getApplicationContext();
      android.widget.Toast.makeText(context, mensaje, android.widget.Toast.LENGTH_SHORT).show();
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}
