# README de entrega del proyecto

Completa este archivo antes de entregar tu actividad en Moodle. Este documento debe permitir que otra persona entienda, instale, ejecute y revise tu proyecto.

## 1. Nombre del proyecto

Feria Rural Digital 

## 2. Integrantes

- Nombre 1: Cristian David Ramirez Cuervo

## 3. Descripcion general

Explica en tus palabras de que trata el proyecto y que problema o necesidad atiende.

R/Este proyecto es una plataforma web diseñada para la gestión de visitantes y seguimiento de procesos en una feria rural. Permite el registro de usuarios interesados, la administración de datos mediante una API local, el seguimiento de requisitos técnicos y la generación de reportes visuales, facilitando la organización técnica del evento.

## 4. Objetivo del proyecto

Explica para que fue creado el proyecto y que se espera lograr con el.
R/El objetivo es implementar una solución web funcional que integre el desarrollo frontend con una base de datos local (JSON Server), permitiendo demostrar capacidades en validación de datos, manejo de estados, diseño responsive y documentación profesional de software.

## 5. Tecnologias utilizadas

Completa la tabla.

| Tecnologia | Uso dentro del proyecto |
|---|---|
| HTML |Estructura semántica de la interfaz.|
| CSS | Estilos visuales y diseño responsive.|
| JavaScript |Lógica de negocio, validaciones y consumo de API. |
| Vite Servidor de desarrollo y empaquetado del sitio.|
| Bootstrap |Framework para diseño UI y componentes responsive.|
| Bootstrap Icons | Iconografía del sistema.|
| SweetAlert2 |Gestión de notificaciones y alertas al usuario.|
| Chart.js |Visualización de datos en el dashboard.|
| JSON Server |Base de datos local para persistencia de información.|

## 6. Instalacion

Escribe los pasos necesarios para instalar el proyecto.

```bash
npm install
```

Agrega aqui cualquier observacion adicional.

con este comando se intala : npm install 
--legacy-peer-deps

## 7. Ejecucion

Escribe el comando para ejecutar el proyecto.

```bash
npm run start
```

Indica las URLs que se deben abrir.

- Sitio web:http://localhost:5173
- API JSON Server:http://localhost:3001

## 8. Estructura de carpetas

Explica la funcion de las carpetas principales.

| Carpeta o archivo | Funcion |
|---|---|
| `index.html` |Punto de entrada del sitio web.|
| `src/css/styles.css` |Estilos personalizados del proyecto.|
| `src/js/` |Lógica funcional (API, UI, validaciones, dashboard).|
| `db.json` |Base de datos local (JSON).|
| `docs/` |Documentación técnica y de proceso.|
| `evidencias/` | Capturas de pantalla y registros de pruebas.|

## 9. Funcionalidades implementadas

Describe las funciones que tiene el proyecto.

1.Formulario de registro de visitantes con validaciones en tiempo real.

2.Bitácora técnica para el registro de pruebas y correcciones.

3.Checklist de requisitos funcionales y técnicos.

4.Dashboard interactivo con gráficos de estado del proyecto.

5.Sistema de base de datos local para persistencia de datos

## 10. Validaciones implementadas

Describe que validaciones tiene el proyecto.

| Campo o modulo | Validacion aplicada |
|---|---|
| Nombre |Campo obligatorio, no vacío.|
| Correo |Formato válido de email (regex).|
| Telefono |Formato numérico, mínimo 10 dígitos. |
| Interes | Selección obligatoria de opción.|
| Bitacora | Registro completo de fecha, error y solución.|

## 11. Pruebas realizadas

Resume las pruebas principales.

Formulario: validación de campos vacíos e incorrectos.
JSON Server: lectura y escritura de datos.
Consola: verificación de errores.
Responsive: pruebas en móvil y escritorio.
Dashboard: actualización de datos en tiempo real.

## 12. Errores encontrados y correcciones aplicadas

Explica minimo tres errores o aspectos revisados.

| Error o hallazgo                    | Correccion aplicada                                     | Evidencia                                  |
| ----------------------------------- | ------------------------------------------------------- | ------------------------------------------ |
| Validación incompleta en formulario | Se agregaron funciones de validación en validaciones.js | evidencias/pruebas/formulario-validado.png |
| Comentarios sin control             | Se implementó validarComentario()                       | evidencias/pruebas/comentario-validado.png |
| Problemas de datos en API           | Se verificó JSON Server y endpoints                     | evidencias/json-server/api-funcionando.png |

## 13. Mejora incremental aplicada
Se implementó una validación adicional en el campo de comentarios para evitar textos demasiado cortos y palabras ofensivas. Esto mejora la calidad de los datos almacenados y refuerza la seguridad del sistema.

## 14. Evidencias

Indica donde estan tus capturas.

| Evidencia | Ruta |
|---|---|
| Consola | |
| Proyecto funcionando | |
| JSON Server | |
| Responsive | |
| Bitacora | |
| Checklist | |

## 15. Preparacion de exposicion

Resume lo que vas a explicar en la exposicion.
Durante la exposición se mostrará:

Ejecución del proyecto con npm run start.
Registro de un visitante en el formulario.
Visualización de datos en JSON Server y dashboard


## 16. Reflexion final

Responde:

- Que aprendiste al documentar el proyecto?
- Que aprendiste al validar y corregir?
- Que mejorarias en una siguiente version?
R/ Aprendí a documentar un proyecto de forma técnica y estructurada.
Aprendí la importancia de validar datos antes de guardarlos.
Aprendí a registrar pruebas y errores para mejorar el sistema.
Mejoraría agregando autenticación de usuarios y edición/eliminación de registros.