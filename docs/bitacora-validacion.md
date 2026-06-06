
# Bitacora de validacion y correccion

Completa esta bitacora con pruebas reales realizadas al proyecto. Debes agregar minimo tres registros. Puedes usar los mismos datos que registraste en la interfaz del proyecto.

| Fecha | Tipo de prueba | Resultado esperado | Resultado obtenido | Error encontrado | Corrección aplicada | Estado | Prioridad | Evidencia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-06-06 | Formulario vacío | El sistema no debe permitir guardar campos vacíos | Se mostraron mensajes de validación y no se guardó | Ninguno | Se verificaron las validaciones obligatorias del formulario | Corregido | Media | evidencias/pruebas/formulario-vacio.png |
| 2026-06-06 | Correo inválido | El sistema debe rechazar correos con formato incorrecto | El registro fue bloqueado correctamente | Ninguno | Se comprobó el funcionamiento de ``validarCorreo()`` | Corregido | Alta | evidencias/pruebas/correo-invalido.png |
| 2026-06-06 | Validación de comentarios | No permitir comentarios muy cortos u ofensivos | El sistema impidió registrar comentarios inválidos | Faltaba validación | Se implementó la función ``validarComentario()`` en ``validaciones.js`` | Corregido | Alta | evidencias/pruebas/comentario-validado.png |

## Reflexión breve
1. Prueba más importante: La validación del formulario de visitantes, porque garantiza que la información almacenada sea correcta y útil.

2. Error que ayudó a mejorar:  El campo de comentarios permitía textos demasiado cortos o inapropiados, lo que motivó la creación de una validación adicional.

3. Cómo comprobaste la corrección: Se probaron comentarios inválidos y el sistema los rechazó, permitiendo solo los que cumplían las condiciones.