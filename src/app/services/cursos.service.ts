import { Injectable } from '@angular/core';
import { CURSOS } from './cursos.data';

export interface Curso {
    id: number;
    nombre: string;
    categoria: string;
}

@Injectable({
    providedIn: 'root'
})
export class CursosService {

    private cursos: Curso[] = CURSOS.map((nombre, index) => ({
        id: index + 1,
        nombre: nombre,
        categoria: this.obtenerCategoriaInicial(nombre)
    }));

    private siguienteId: number = this.cursos.length + 1;

    private obtenerCategoriaInicial(nombre: string): string {

        switch (nombre) {

            case 'Python':
            case 'JavaScript':
                return 'Programación';

            case 'Angular':
                return 'Desarrollo Web';

            case 'NativeScript':
                return 'Desarrollo Móvil';

            default:
                return 'Tecnología';
        }
    }

    obtenerCursos(): string[] {

        return this.cursos.map(curso => curso.nombre);
    }

    obtenerCatalogo(): Curso[] {

        return [...this.cursos];
    }

    obtenerCurso(id: number): Curso | undefined {

        return this.cursos.find(curso => curso.id === id);
    }

    agregarCursoAleatorio(): Curso {

        const nombres = [
            'Java',
            'TypeScript',
            'SQL',
            'C#',
            'PHP',
            'React',
            'Kotlin',
            'Flutter',
            'Linux',
            'Ciberseguridad'
        ];

        const nombre =
            nombres[Math.floor(Math.random() * nombres.length)];

        const nuevoCurso: Curso = {
            id: this.siguienteId++,
            nombre: nombre,
            categoria: 'Tecnología'
        };

        this.cursos.push(nuevoCurso);

        return nuevoCurso;
    }

    actualizarNombre(id: number, nombre: string): boolean {

        const curso = this.obtenerCurso(id);

        if (!curso || nombre.trim().length < 3) {
            return false;
        }

        curso.nombre = nombre.trim();

        return true;
    }

    actualizarCategoria(id: number, categoria: string): boolean {

        const curso = this.obtenerCurso(id);

        if (!curso) {
            return false;
        }

        curso.categoria = categoria;

        return true;
    }
}