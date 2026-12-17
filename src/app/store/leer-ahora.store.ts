import { createAction, createReducer, on, props } from '@ngrx/store';
import { Producto } from '../productos/services/productos.service';

// 1. Acciones
export const agregarLeerAhora = createAction(
  '[Productos] Agregar Leer Ahora',
  props<{ producto: Producto }>()
);

export const quitarLeerAhora = createAction(
  '[Home] Quitar Leer Ahora',
  props<{ id: number }>()
);

// 2. Estado inicial
export interface AppState {
  leerAhora: Producto[];
}

export const initialState: Producto[] = [];

// 3. Reducer
export const leerAhoraReducer = createReducer(
  initialState,
  on(agregarLeerAhora, (state, { producto }) => {
    const yaExiste = state.some(p => p.id === producto.id);
    return yaExiste ? state : [...state, producto];
  }),
  on(quitarLeerAhora, (state, { id }) => state.filter(p => p.id !== id))
);
