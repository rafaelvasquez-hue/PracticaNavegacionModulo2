import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';

import {
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    registerElement
} from '@nativescript/angular';

import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';

import { InicioComponent } from './inicio/inicio.component';
import { DetalleComponent } from './detalle/detalle.component';

import { NavegacionRoutingModule } from './navegacion-routing.module';

import { NombreCursoDirective } from '../validadores/nombre-curso.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
    declarations: [
        InicioComponent,
        DetalleComponent,
        NombreCursoDirective
    ],
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule,
        NavegacionRoutingModule
    ],
    schemas: [
        NO_ERRORS_SCHEMA
    ]
})
export class NavegacionModule { }