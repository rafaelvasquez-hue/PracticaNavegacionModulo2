
# Catálogo de cursos multiplataforma - Módulo 2

## Autor

Rafael Vásquez Alzamora

## Descripción del proyecto

Aplicación desarrollada con NativeScript, Angular y TypeScript para gestionar un catálogo interactivo de cursos.

El proyecto incorpora formularios con validaciones, navegación entre pantallas, actualización dinámica de listados, diálogos, notificaciones, gestos, animaciones y una pantalla de bienvenida personalizada.

## Requisitos del Módulo 2

1. ListView con una plantilla anidada mediante FlexboxLayout.
2. Navegación desde el listado hacia el detalle utilizando RouterExtensions.navigate().
3. Actualización del listado mediante el plugin Pull to Refresh.
4. Diálogo Action para modificar la categoría de un curso.
5. Notificaciones mediante el plugin Toasty.
6. Vinculación bidireccional de datos mediante [(ngModel)].
7. Validador personalizado mediante una directiva de Angular.
8. Detección del gesto Long Press.
9. Animación de rotación del botón Actualizar catálogo.
10. Splash Screen personalizado para Android.

## Tecnologías utilizadas

- NativeScript
- Angular
- TypeScript
- Android Studio
- Node.js
- CSS
- Git y GitHub

## Plugins utilizados

- @nativescript-community/ui-pulltorefresh
- @triniwiz/nativescript-toasty

## Funcionalidades

- Búsqueda de cursos por nombre y categoría.
- Visualización del detalle de cada curso.
- Edición y validación del nombre.
- Actualización de categorías.
- Incorporación aleatoria de nuevos cursos.
- Notificaciones al usuario.
- Detección de gestos y animaciones.

## Instalación de dependencias

    npm ci

## Compilación para Android

    tns build android

## Ejecución en Android

    tns run android

## Plantilla original

https://github.com/NativeScript/nativescript-app-templates

## Proyecto del Módulo 1

https://github.com/rafaelvasquez-hue/PracticaNavegacion

## Observaciones

La aplicación fue compilada, instalada y ejecutada en un emulador Android.

Los cambios del catálogo se almacenan en memoria durante la ejecución.

La versión iOS no ha sido probada.

## Finalidad académica

Proyecto desarrollado para la evaluación del Módulo 2 de Coursera.
