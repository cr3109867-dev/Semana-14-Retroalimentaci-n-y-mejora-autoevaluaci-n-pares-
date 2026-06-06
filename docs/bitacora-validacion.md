
# Bitacora de validacion y correccion

Completa esta bitacora con pruebas reales realizadas al proyecto. Debes agregar minimo tres registros. Puedes usar los mismos datos que registraste en la interfaz del proyecto.

| Fecha | Tipo de prueba | Resultado esperado | Resultado obtenido | Error encontrado | Correccion aplicada | Estado | Prioridad | Evidencia |
|---|---|---|---|---|---|---|---|---|
| 2026-06-06 | Formulario vacio | El sistema no debe permitir guardar campos vacios | Se mostraron mensajes de validacion y no se guardo el registro | Ninguno | Se verificaron las validaciones obligatorias del formulario | Corregido | Media | evidencias/pruebas/formulario-vacio.png |
| 2026-06-06 | Correo invalido | El sistema debe rechazar correos con formato incorrecto | El registro fue bloqueado correctamente | Ninguno | Se comprobo el funcionamiento de validarCorreo() | Corregido | Alta | evidencias/pruebas/correo-invalido.png |
| 2026-06-06 | Validacion de comentarios | No permitir comentarios muy cortos u ofensivos | El sistema impidio registrar comentarios invalidos | Faltaba una validacion especifica para comentarios | Se implemento la funcion validarComentario() en validaciones.js | Corregido | Alta | evidencias/pruebas/comentario-validado.png |

## Reflexion breve

Responde:

### 1. Cual fue la prueba mas importante que realizaste?

La prueba mas importante fue la validacion del formulario de visitantes, ya que garantiza que la informacion almacenada sea correcta y util para el proyecto.

### 2. Que error o hallazgo te ayudo a mejorar el proyecto?

Se detecto que el campo de comentarios permitia textos demasiado cortos y contenido inapropiado. Esto motivo la creacion de una validacion adicional para mejorar la calidad de los datos.

### 3. Como comprobaste que la correccion funciono?

Se realizaron pruebas ingresando comentarios cortos y palabras prohibidas. El sistema rechazo los registros incorrectos y permitio aquellos que cumplian las condiciones establecidas.