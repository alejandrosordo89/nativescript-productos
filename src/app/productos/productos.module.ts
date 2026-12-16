import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nstudio/nativescript-pulltorefresh';

import { ProductosRoutingModule } from './productos-routing.module';
import { ListaComponent } from './lista/lista.component';
import { DetalleComponent } from './detalle/detalle.component';
import { MinLongitudDirective } from './directives/min-longitud.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    ProductosRoutingModule
  ],
  declarations: [
    ListaComponent,
    DetalleComponent,
    MinLongitudDirective
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class ProductosModule {}
