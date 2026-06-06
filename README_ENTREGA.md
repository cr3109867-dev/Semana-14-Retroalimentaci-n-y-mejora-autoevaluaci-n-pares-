1. Nombre del proyecto
Feria Rural Digital – 

2. Integrantes
Cristian David Ramírez Cuervo

3. Descripción general
Este proyecto es una plataforma web diseñada para la gestión de visitantes y el seguimiento técnico de procesos en una feria rural. Permite el registro de usuarios interesados, la administración de datos mediante una API local, el seguimiento de requisitos técnicos y la generación de reportes visuales, facilitando la organización técnica del evento.

4. Objetivo del proyecto
El objetivo es implementar una solución web funcional que integre el desarrollo frontend con una base de datos local (JSON Server), permitiendo demostrar capacidades en validación de datos, manejo de estados, diseño responsive y documentación profesional de software.

5. Tecnologías utilizadas

| Tecnología | Uso dentro del proyecto |
| --- | --- |
| HTML | Estructura semántica de la interfaz |
| CSS | Estilos visuales y diseño responsive |
| JavaScript | Lógica de negocio, validaciones y consumo de API |
| Vite | Servidor de desarrollo y empaquetado del sitio |
| Bootstrap | Framework para diseño UI y componentes responsive |
| Bootstrap Icons | Iconografía del sistema |
| SweetAlert2 | Notificaciones y alertas al usuario |
| Chart.js | Visualización de datos en el dashboard |
| JSON Server | Base de datos local para persistencia de información |

6. Instalación

npm install
# Si hay conflictos de dependencias:
npm install --legacy-peer-deps


7. Ejecución

npm run start

Sitio web: http://localhost:5173

API JSON Server: http://localhost:3001

Endpoints:

http://localhost:3001/visitantes

http://localhost:3001/bitacora

http://localhost:3001/checklist

http://localhost:3001/exposicion


8. Estructura de carpetas

| Carpeta o archivo | Función |
| --- | --- |
| ``index.html`` | Punto de entrada del sitio web |
| ``src/css/styles.css`` | Estilos personalizados del proyecto |
| ``src/js/`` | Lógica funcional (API, UI, validaciones, dashboard) |
| ``db.json`` | Base de datos local (JSON) |
| ``docs/`` | Documentación técnica y de proceso |
| ``evidencias/`` | Capturas de pantalla y registros de pruebas |

9. Funcionalidades implementadas
Formulario de registro de visitantes con validaciones en tiempo real.

Bitácora técnica para el registro de pruebas y correcciones.

Checklist de requisitos funcionales y técnicos.

Dashboard interactivo con gráficos de estado del proyecto.

Sistema de base de datos local para persistencia de datos.

10. Validaciones implementadas

| Campo o módulo | Validación aplicada |
| --- | --- |
| Nombre | Campo obligatorio, no vacío |
| Correo | Formato válido de email (regex) |
| Teléfono | Formato numérico, mínimo 10 dígitos |
| Interés | Selección obligatoria de opción |
| Bitácora | Registro completo de fecha, error y solución |

11. Pruebas realizadas
Formulario: validación de campos vacíos e incorrectos.

JSON Server: lectura y escritura de datos.

Consola: verificación de errores.

Responsive: pruebas en móvil y escritorio.

Dashboard: actualización de datos en tiempo real.

12. Errores encontrados y correcciones aplicadas

| Error o hallazgo | Corrección aplicada | Evidencia |
| --- | --- | --- |
| Validación incompleta en formulario | Se agregaron funciones de validación en ``validaciones.js`` | evidencias/pruebas/formulario-validado.png |
| Comentarios sin control | Se implementó ``validarComentario()`` | evidencias/pruebas/comentario-validado.png |
| Problemas de datos en API | Se verificó JSON Server y endpoints | evidencias/json-server/api-funcionando.png |

13. Mejora incremental aplicada
Se implementó una validación adicional en el campo de comentarios para evitar textos demasiado cortos y palabras ofensivas. Esto mejora la calidad de los datos almacenados y refuerza la seguridad del sistema.

| Evidencia | Ruta |
| --- | --- |
| Consola sin errores | evidencias/consola/consola-ok.png |
| Proyecto funcionando | evidencias/pruebas/proyecto-funcionando.png |
| JSON Server | evidencias/json-server/api-funcionando.png |
| Responsive | evidencias/responsive/vista-movil.png |
| Bitácora | evidencias/pruebas/bitacora-registros.png |
| Checklist | evidencias/pruebas/checklist-completo.png |

15. Preparación de exposición
Durante la exposición se mostrará:

Ejecución del proyecto con npm run start.

Registro de un visitante en el formulario.

Visualización de datos en JSON Server y dashboard.

Explicación de pruebas realizadas, errores encontrados y correcciones aplicadas.

Presentación de la mejora incremental y reflexión final.

16. Reflexión final
Aprendí a documentar un proyecto de forma técnica y estructurada.

Aprendí la importancia de validar datos antes de guardarlos.

Aprendí a registrar pruebas y errores para mejorar el sistema.

Mejoraría agregando autenticación de usuarios y edición/eliminación de registros.
