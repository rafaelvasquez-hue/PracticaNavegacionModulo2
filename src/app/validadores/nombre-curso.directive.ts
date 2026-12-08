import { Directive, forwardRef } from '@angular/core';

import {
    AbstractControl,
    NG_VALIDATORS,
    ValidationErrors,
    Validator
} from '@angular/forms';

@Directive({
    selector: '[appNombreCurso]',
    standalone: false,
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => NombreCursoDirective),
            multi: true
        }
    ]
})
export class NombreCursoDirective implements Validator {

    validate(control: AbstractControl): ValidationErrors | null {

        const nombre = String(control.value ?? '').trim();

        if (nombre.length < 3) {
            return {
                nombreCursoInvalido: true
            };
        }

        return null;
    }
}