import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Toasty } from '@triniwiz/nativescript-toasty';

import { CursosService } from '../../services/cursos.service';

@Component({
    selector: 'ns-detalle',
    templateUrl: './detalle.component.html',
    styleUrls: ['./detalle.component.css'],
    standalone: false
})
export class DetalleComponent implements OnInit {

    id: number = 0;
    nombre: string = '';
    categoria: string = '';

    constructor(
        private routerExtensions: RouterExtensions,
        private route: ActivatedRoute,
        private cursosService: CursosService
    ) { }

    ngOnInit(): void {

        this.id = Number(
            this.route.snapshot.queryParamMap.get('id') || 0
        );

        const curso = this.cursosService.obtenerCurso(this.id);

        if (curso) {
            this.nombre = curso.nombre;
            this.categoria = curso.categoria;
        }
    }

    guardar(): void {

        const actualizado = this.cursosService.actualizarNombre(
            this.id,
            this.nombre
        );

        if (!actualizado) {

            new Toasty({
                text: 'No se pudo guardar. Verifique el nombre del curso.'
            }).show();

            return;
        }

        new Toasty({
            text: 'Curso actualizado correctamente'
        }).show();

        this.regresar();
    }

    regresar(): void {

        this.routerExtensions.back();
    }
}

