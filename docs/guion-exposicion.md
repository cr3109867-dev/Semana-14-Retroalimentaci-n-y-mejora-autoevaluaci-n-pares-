Guion de exposición técnica
1. Proyecto entregado
El proyecto se llama Feria Rural Digital – Versión documentada. Es una plataforma web que permite gestionar visitantes, registrar pruebas técnicas y visualizar el estado del proyecto en un dashboard.

2. Problema o necesidad que atiende
Responde a la necesidad de organizar de manera técnica y profesional los procesos de una feria rural, garantizando que los datos de visitantes sean válidos y que el sistema pueda ser evaluado con calidad.

3. Tecnologías usadas
HTML, CSS y JavaScript para la interfaz y lógica.

Vite como servidor de desarrollo.

Bootstrap y Bootstrap Icons para diseño responsive.

SweetAlert2 para alertas visuales.

Chart.js para gráficos en el dashboard.

JSON Server como base de datos local.

4. Funcionalidades principales
Registro de visitantes con validaciones.

Bitácora de pruebas y correcciones.

Checklist de requisitos técnicos.

Dashboard con métricas y gráficos.

Documentación técnica organizada.

5. Pruebas realizadas
Validación de formulario vacío.

Rechazo de correos inválidos.

Control de comentarios inapropiados.

Verificación de JSON Server funcionando.

Pruebas de responsive en móvil y escritorio.

Consola sin errores críticos.

6. Errores encontrados
Validaciones incompletas en el formulario.

Falta de control en comentarios.

Problemas iniciales con la API local.

7. Correcciones aplicadas
Se agregaron funciones de validación en validaciones.js.

Se implementó validarComentario() para mejorar la calidad de datos.

Se verificaron y ajustaron endpoints de JSON Server.

8. Mejora incremental aplicada
Se añadió una validación adicional en el campo de comentarios para evitar textos demasiado cortos y palabras ofensivas, mejorando la calidad de los registros.

9. Reflexión final
Este proyecto permitió aprender a:

Documentar de forma técnica y estructurada.

Validar datos antes de guardarlos.

Registrar pruebas y errores para mejorar el sistema.

Pensar en mejoras futuras como autenticación y edición/eliminación de registros.