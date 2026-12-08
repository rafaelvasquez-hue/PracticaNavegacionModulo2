import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';

import {
    Application,
    isAndroid,
    Dialogs,
    View
} from '@nativescript/core';

import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Toasty } from '@triniwiz/nativescript-toasty';

import {
    CursosService,
    Curso
} from '../../services/cursos.service';

@Component({
    selector: 'ns-inicio',
    templateUrl: './inicio.component.html',
    styleUrls: ['./inicio.component.css'],
    standalone: false
})
export class InicioComponent implements OnInit {

    cursos: Curso[] = [];
    cursosFiltrados: Curso[] = [];

    busqueda: string = '';
    mensajeAndroid: string = '';

    constructor(
        private routerExtensions: RouterExtensions,
        private cursosService: CursosService
    ) {
        if (isAndroid) {
            this.mensajeAndroid = 'Ejecutando en Android';
        }
    }

    ngOnInit(): void {

        this.cargarCursos();
    }

    cargarCursos(): void {

        this.cursos = this.cursosService.obtenerCatalogo();

        this.filtrarCursos();
    }

    onDrawerButtonTap(): void {

        const drawer =
            Application.getRootView() as RadSideDrawer;

        drawer.showDrawer();
    }

    filtrarCursos(): void {

        const texto = this.busqueda.toLowerCase().trim();

        this.cursosFiltrados = this.cursos.filter(curso =>
            curso.nombre.toLowerCase().includes(texto) ||
            curso.categoria.toLowerCase().includes(texto)
        );
    }

    verDetalle(curso: Curso): void {

        this.routerExtensions.navigate(
            ['/navegacion/detalle'],
            {
                queryParams: {
                    id: curso.id,
                    nombre: curso.nombre,
                    categoria: curso.categoria
                }
            }
        );
    }

    onItemTap(args: any): void {

        const curso = this.cursosFiltrados[args.index];

        if (curso) {
            this.verDetalle(curso);
        }
    }

    agregarCurso(): void {

        this.cursosService.agregarCursoAleatorio();

        this.cargarCursos();
    }

    onRefresh(args: any): void {

        const pullToRefresh = args.object;

        setTimeout(() => {

            try {

                this.agregarCurso();

                this.mostrarToast('Nuevo curso agregado');

            } finally {

                pullToRefresh.refreshing = false;
            }

        }, 1000);
    }

    async cambiarCategoria(curso: Curso): Promise<void> {

        const categoria = await Dialogs.action({
            title: 'Seleccionar categoría',
            message: curso.nombre,
            cancelButtonText: 'Cancelar',
            actions: [
                'Programación',
                'Desarrollo Web',
                'Desarrollo Móvil',
                'Tecnología'
            ]
        });

        if (categoria && categoria !== 'Cancelar') {

            this.cursosService.actualizarCategoria(
                curso.id,
                categoria
            );

            this.cargarCursos();

            this.mostrarToast('Categoría actualizada');
        }
    }

    mostrarToast(mensaje: string): void {

        new Toasty({
            text: mensaje
        }).show();
    }

    onLongPress(): void {

        this.mostrarToast(
            'Gesto de pulsación prolongada detectado'
        );
    }

    async animarBoton(args: any): Promise<void> {

        const boton = args.object as View;

        await boton.animate({
            rotate: 360,
            duration: 500
        });

        boton.rotate = 0;

        this.agregarCurso();

        this.mostrarToast('Catálogo actualizado');
    }
}