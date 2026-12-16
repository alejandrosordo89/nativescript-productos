import { Directive, Input } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[nsMinLongitud]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinLongitudDirective,
      multi: true
    }
  ],
  standalone: false
})
export class MinLongitudDirective implements Validator {
  @Input('nsMinLongitud') minLongitud = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const valor = (control.value || '').toString().trim();
    if (valor.length > 0 && valor.length < Number(this.minLongitud)) {
      return { minLongitud: { requerido: this.minLongitud, actual: valor.length } };
    }
    return null;
  }
}
